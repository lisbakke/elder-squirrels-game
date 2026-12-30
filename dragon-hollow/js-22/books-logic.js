// How one page of a drowned book is made from another: what the sea did to the word, and which letters turned to gold.
const sorted = (w) => [...w].sort().join('');
const without = (w, i) => w.slice(0, i) + w.slice(i + 1);
const drops = (long, short) => [...long].map((_, i) => i).filter((i) => without(long, i) === short);

// The first of these that is true is the one the page tells about.
export function change(from, to, mark = null) {
  if (mark === '~') return 'echo';
  if (mark === '+') return 'link';
  const d = to.length - from.length;
  if (!d) {
    if ([...from].reverse().join('') === to) return 'back';
    if ([...from].filter((c, i) => c !== to[i]).length === 1) return 'swap';
    if (sorted(from) === sorted(to)) return 'stir';
  }
  if (d === -1) {
    const at = drops(from, to);
    if (at.includes(0)) return 'front';
    if (at.includes(from.length - 1)) return 'tail';
    if (at.length) return 'middle';
    if ([...from].some((_, i) => sorted(without(from, i)) === sorted(to))) return 'sink';
  }
  if (d === 1) {
    const at = drops(to, from);
    if (at.includes(0)) return 'crab';
    if (at.includes(to.length - 1)) return 'barnacle';
    if (at.length) return 'fish';
    if ([...to].some((_, i) => sorted(without(to, i)) === sorted(from))) return 'splash';
  }
  return null;
}

// What the page says, in the library's own way, and the same thing in plain words.
export const SEA = {
  stir: [(w) => `A whirlpool stirs ${w}.`, (w) => `Mix up the letters of ${w}.`],
  back: [(w) => `${w} swims backward.`, (w) => `Read ${w} from right to left.`],
  swap: [(w) => `The tide trades one letter of ${w}.`, (w) => `Change just one letter of ${w}. The others stay where they are.`],
  front: [(w) => `A wave knocks the front off ${w}.`, (w) => `Take away the first letter of ${w}.`],
  tail: [(w) => `An eel bites the tail off ${w}.`, (w) => `Take away the last letter of ${w}.`],
  middle: [(w) => `Something slips out of the middle of ${w}.`, (w) => `Take away one letter from inside ${w}.`],
  sink: [(w) => `One letter of ${w} sinks, and a whirlpool stirs the rest.`, (w) => `Take away one letter of ${w}, then mix up the others.`],
  crab: [(w) => `A crab climbs onto the front of ${w}.`, (w) => `Add one letter at the start of ${w}.`],
  barnacle: [(w) => `A barnacle sticks to the end of ${w}.`, (w) => `Add one letter at the end of ${w}.`],
  fish: [(w) => `A fish swims into the middle of ${w}.`, (w) => `Add one letter somewhere inside ${w}.`],
  splash: [(w) => `A fish jumps into ${w}, and a whirlpool stirs them all.`, (w) => `Add one letter to ${w}, then mix them all up.`],
  echo: [(w) => `${w} echoes in a seashell.`, (w) => `It sounds the same as ${w}, but it is spelled another way.`],
  link: [(w) => `${w} swims in front of it, and the two hold hands.`, (w) => `Put it right after ${w}, and together they make one longer word.`],
};

// Which letters are gold: every page gives one or two, and together they are the last answer, all mixed up.
export function gold({ last, pages }) {
  const used = pages.map(() => []);
  const go = (i) => {
    if (i === last.length) return used.every((u) => u.length);
    if (used.filter((u) => !u.length).length > last.length - i) return false;
    const order = pages.map((_, p) => p).sort((a, b) => used[a].length - used[b].length || (a * 3 + i) % 5 - (b * 3 + i) % 5);
    for (const p of order) {
      if (used[p].length > 1) continue;
      const at = [...pages[p].word].findIndex((c, k) => c === last[i] && !used[p].includes(k));
      if (at < 0) continue;
      used[p].push(at);
      if (go(i + 1)) return true;
      used[p].pop();
    }
    return false;
  };
  return go(0) ? used.map((u) => u.sort((a, b) => a - b)) : null;
}
