// What a full-grown dragon can do for her. One comes along to each game, and once a day it can use its power.
//
// A power is one or more verbs, each with a strength. A game says which verbs it knows, and in what words:
//   aids: { burn: (n) => 'Burns five letters...' }      on the game itself, next to its id and title
//   aid(verb, n)                                         on what mount() returns. It does it, and gives the news to say,
//                                                        or null if there is nothing it could do just then
// Whatever a power changes goes in the game's own `state`, so leaving and coming back keeps it.
// A new game that knows a few verbs works with every dragon that has them; nothing here has to change.
//
//   burn    takes away wrong answers         chance  another try, or a mistake forgiven
//   reveal  a piece of the answer, in place  sniff   a piece of the answer, but not where it goes
//   gather  things that belong together      seek    where the greatest treasure is
//   strike  the exact spot to look at        truth   something true about the answer in words
import { BABIES } from './roster.js';

// By element for most of them: Rare ones are twice as strong.
const BY_ELEMENT = {
  fire: ['Flame Breath', 'burns away wrong answers', 'burn'],
  water: ['Second Splash', 'gives you another try', 'chance'],
  petal: ['Full Bloom', 'makes flowers bloom on things that belong together', 'gather'],
  leaf: ['Super Sniffer', 'sniffs out letters that you need', 'sniff'],
  storm: ['Lightning Strike', 'strikes the very spot to look at', 'strike'],
  stone: ['Stone Truth', 'tells you something that is always true', 'truth'],
  star: ['Starlight', 'lights up a piece of the answer', 'reveal'],
  gold: ['Treasure Nose', 'smells where the treasure is', 'seek'],
  frost: ['Deep Freeze', 'freezes mistakes, so they do not count', 'chance'],
};
// These have a power all of their own, and it helps in every game.
const OWN = {
  Majesty: ['Royal Command', 'orders the puzzle to give up its secrets', { truth: 1, seek: 1, reveal: 1 }],
  Solstice: ['Sunburst', 'burns and blooms like the summer sun', { burn: 3, gather: 2, reveal: 1 }],
  Nocturne: ['Moonlight', 'shines on what is hidden in the dark', { reveal: 2, seek: 2, gather: 1 }],
  Evermist: ['Frozen Time', 'turns back time on your mistakes', { chance: 3, sniff: 2 }],
  Oldwood: ['Old Wisdom', 'remembers the answer to everything', { truth: 2, sniff: 2 }],
  Tempest: ['Three Heads', 'has one kind of help for each head', { strike: 1, burn: 1, chance: 1 }],
  Folio: ['Open Book', 'looks it up in its pages', { reveal: 2, truth: 2, strike: 1 }],
};
const verbs = (i) => { const b = BABIES[i], own = OWN[b.name]; return own ? own[2] : { [BY_ELEMENT[b.element][2]]: b.rarity + 1 }; };
export function powerOf(i) {
  const [name, about] = OWN[BABIES[i].name] ?? BY_ELEMENT[BABIES[i].element];
  return { name, about, verbs: verbs(i) };
}

// The verbs of this dragon that this game knows: [[verb, strength]]
const shared = (i, game) => Object.entries(verbs(i)).filter(([v]) => game.aids?.[v]);
export const canHelp = (i, game) => shared(i, game).length > 0;
export const describe = (i, game) => shared(i, game).map(([v, n]) => game.aids[v](n).replace(/[^.!?]$/, '$&.')).join(' ');

// ---------- once a day ----------

export const today = (now = new Date()) => `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`; // her own midnight
export const isRested = (i, store, now) => store.powers[i] !== today(now);
export const grown = (store) => store.babies.filter((b) => b.stage === 2);
export const team = (store, game) => grown(store).filter((b) => canHelp(b.i, game));

// Uses it, in the game that is open (what mount() gave back). Null if there was nothing to do, and then it is not spent.
export function unleash(i, game, open, store, now) {
  if (!isRested(i, store, now)) return null;
  const news = shared(i, game).map(([v, n]) => open.aid(v, n)).filter(Boolean);
  if (!news.length) return null;
  store.powers[i] = today(now);
  return news.join(' ');
}
