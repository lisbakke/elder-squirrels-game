// The weekly boss battle: one rival dragon, five rounds, one of each game. This file knows the rules and
// the manners of the rivals. What they look like is in rivals.js, and main.js puts it all on the screen.
import { favorite } from './growing.js';

// Every rival bends the rules of some games. The games look for these in ctx.rules.
export const TRICKS = {
  five: { game: 'word', text: 'Five guesses, not six' },
  dark: { game: 'word', text: 'The keys keep no colors' },
  clue: { game: 'trail', text: 'No clue until you find 3 words' },
  two: { game: 'hoards', text: 'Two lanterns, not four' },
  quiet: { game: 'hoards', text: 'Nobody says when you are close' },
  one: { game: 'fibs', text: 'One guess, not three' },
  hard: { game: 'chess', text: 'Harder puzzles than usual' },
};

// The tricks are in order: two on the first visit, and one more each time it comes back.
export const RIVALS = [
  {
    id: 'grudge', name: 'Grudge', title: 'the Iron Dragon', tricks: ['five', 'two', 'one', 'clue'],
    lands: 'MOVE ASIDE! I am Grudge, and I know everything there is to know. Your guesses? Mine now. Your lanterns? Mine too!',
    waits: 'Still here? Good. I was running out of things to take.',
    hit: ['OOF! My best rivet!', 'That one dented!', 'Hey! I was using that armor!'], crit: ['CLANG! Right in the furnace!', 'My bolts! My beautiful bolts!'], miss: ['HA! Did you feel the ground shake? That was me, winning.', 'Not a scratch. Look. Not one!'],
    wins: 'And THAT is how it is done. Go and polish your scales. I will be here tomorrow.',
    beaten: 'We had a teacher once. I took everything from everybody, and she only ever asked me what I wanted it for. Hmph. I don\'t know.',
    again: 'Beaten again! What do you do, when you do not know an answer? You just go and look? Huh.', prize: 'Iron Crown',
  },
  {
    id: 'vesper', name: 'Vesper', title: 'the Dusk Moth', tricks: ['clue', 'dark', 'quiet', 'hard'],
    lands: 'Hush, little rider. I am Vesper, and I have already seen how this ends. I will hide a few things from you. You will not even notice.',
    waits: 'Back again? I never left. You just did not see me.',
    hit: ['Oh! Moonbeams, that stung.', 'You saw through that one.', 'My wings! They are very delicate.'], crit: ['How? It was so well hidden!', 'All four of my eyes are watering!'], miss: ['Too dark for you, little rider?', 'It was right in front of you. It always is.'],
    wins: 'Night falls on everybody sometimes. Sleep, and come back tomorrow.',
    beaten: 'Somebody used to sit in the dark with me, and ask what I was hiding from. I said, nothing. Why did I say that? I don\'t know.',
    again: 'You found everything I hid. Tell me, what is it like to look for something, and not know what it is?', prize: 'Moonlit Moth',
  },
  {
    id: 'jinx', name: 'Jinx', title: 'the Jester', tricks: ['one', 'quiet', 'dark', 'hard'],
    lands: 'Ta-daaa! Jinx is the name, and winning is the game! Do I cheat? Yes! But I told you so, and that makes it honest!',
    waits: 'Pick a card, any card! Oh look, it says you lose. What are the odds?',
    hit: ['Ouch! That was my funny bone!', 'You rang my bell!', 'Hey, no fair being good at this!'], crit: ['I dropped all three balls!', 'My hat! My beautiful hat!'], miss: ['Tricked you! Tricked you!', 'Hee hee! Want a hint? Too bad!'],
    wins: 'Thank you, thank you, I am here all week! No, really. Come back tomorrow!',
    beaten: 'I have ten thousand jokes, and one riddle I never got. My old teacher asked it. I told her I knew the answer. Between you and me? I don\'t know it!',
    again: 'You got me again! Teach me that one, will you? How did you know which part to look at first?', prize: 'Golden Bells',
  },
  {
    id: 'brine', name: 'Captain Brine', title: 'the Kraken Dragon', tricks: ['two', 'hard', 'clue', 'five'],
    lands: 'Avast! Captain Brine has sailed seven seas and learned every secret in them. Hand over your treasure, or battle me for it!',
    waits: 'Arr, there ye be! My arms were getting cold. All eight of them.',
    hit: ['Shiver me tentacles!', 'Ye sank my second-best boat!', 'Blub! A lucky shot!'], crit: ['A direct hit! Man the pumps!', 'Not me hat! Anything but me hat!'], miss: ['Har har! Lost at sea!', 'Down ye go, to the bottom with the clams!'],
    wins: 'Yer treasure is safe with me! Come and fight for it tomorrow, if ye dare.',
    beaten: 'I sailed seven seas looking for our old teacher. Not one port ever saw her go by. Where is she, then? Arr, I don\'t know.',
    again: 'Beaten fair and square. Tell me, sailor, what would ye go looking for, if ye had a ship?', prize: 'Captain\'s Hat',
  },
];
export const rivalOf = (id) => RIVALS.find((r) => r.id === id);

export const ROUNDS = ['word', 'trail', 'hoards', 'fibs', 'chess'];
const HEARTS = [7, 8, 9], TIRED = 5; // a rival who has beaten her is a heart weaker the next day, down to this
export const DAMAGE = { perfect: 2, good: 1, tried: 0 };

export const noBattle = () => ({ came: 0, visits: {}, wins: {}, rival: null, until: null, told: true, rest: null, lost: 0, on: false, champion: null, left: 0, rounds: {}, runs: {} });

const pad = (n) => String(n).padStart(2, '0');
export const dayOf = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const later = (day, n) => { const [y, m, d] = day.split('-').map(Number); return new Date(y, m - 1, d + n); };
export const tomorrow = (day) => dayOf(later(day, 1));
// A new rival lands on a Saturday, but nobody leaves before it has had four days.
export function leaves(day) { for (let n = 4; ; n++) { const d = later(day, n); if (d.getDay() === 6) return dayOf(d); } }

// Sends in the next rival when it is time. A battle under way is always finished first. True if somebody new came.
export function arrive(b, day, ready = true) {
  if (!ready || b.on || (b.until && day < b.until)) return false;
  const { id } = RIVALS[b.came % RIVALS.length];
  b.came++;
  b.visits[id] = (b.visits[id] ?? 0) + 1;
  Object.assign(b, { rival: id, until: leaves(day), told: false, rest: null, lost: 0, champion: null, rounds: {}, runs: {}, left: 0 });
  return true;
}
const visit = (b) => (b.visits[b.rival] ?? 1) - 1;
export const heartsOf = (b) => Math.max(TIRED, HEARTS[Math.min(visit(b), HEARTS.length - 1)] - b.lost);
export const tricksOf = (b) => rivalOf(b.rival).tricks.slice(0, 2 + visit(b));
export const trickIn = (b, game) => tricksOf(b).find((t) => TRICKS[t].game === game) ?? null;
// What a game is told in ctx.rules
export const rulesFor = (b, game) => { const t = trickIn(b, game); return t ? { [t]: true } : {}; };
export const canFight = (b, day) => !!b.rival && !b.on && (!b.rest || day >= b.rest);

// `champion` is a full-grown dragon, by its place in the roster, or null for the one she started with.
export function begin(b, champion) { Object.assign(b, { on: true, champion, left: heartsOf(b), rounds: {}, runs: {} }); }
const bonus = (b, game) => (b.champion !== null && favorite(b.champion) === game ? 1 : 0);
export const loves = (b, game) => bonus(b, game) > 0;
export const roundsLeft = (b) => ROUNDS.filter((g) => !b.rounds[g]);
export const most = (b) => roundsLeft(b).reduce((n, g) => n + DAMAGE.perfect + bonus(b, g), 0);

// One finished round. Says how hard it hit, and whether that ended the battle.
export function strike(b, game, how, day) {
  const hits = DAMAGE[how] && DAMAGE[how] + bonus(b, game);
  b.rounds[game] = { how, hits };
  delete b.runs[game];
  b.left = Math.max(0, b.left - hits);
  const end = !b.left ? 'won' : most(b) < b.left ? 'lost' : null;
  if (end) { b.on = false; b.runs = {}; }
  if (end === 'won') { b.wins[b.rival] = (b.wins[b.rival] ?? 0) + 1; b.rival = null; }
  if (end === 'lost') { b.lost++; b.rest = tomorrow(day); if (b.until <= b.rest) b.until = tomorrow(b.rest); } // it always stays for a rematch
  return { hits, end };
}
