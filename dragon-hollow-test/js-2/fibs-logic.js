// The rule of The Fibbing Dragon: two dragons are right in everything they say, one is wrong in everything.
export const NAMES = ['Ember', 'Moss', 'Opal'], SPEAKERS = ['ember', 'moss', 'opal'];

// Is this true, if `word` were the treasure and `fibber` the one who fibs?
export const holds = (s, word, fibber) => (s.yes ? s.yes.includes(word) : (s.about === fibber) === s.fib);

// Every word and fibber that fit all that is said. A fair board has exactly one.
export function solutions({ words, says }, gossip = true) {
  return words.flatMap((word) => [0, 1, 2].filter((f) => says.every((list, i) => list.every((s) => (!s.yes && !gossip) || holds(s, word, f) === (i !== f)))).map((fibber) => ({ word, fibber })));
}
const list = (names) => names.join(' and ');

// Why a wrong word cannot be the treasure, for the player to learn from.
export function whyNot({ says }, word) {
  const right = says.map((l) => { const about = l.filter((s) => s.yes); return about.filter((s) => holds(s, word)).length / about.length; });
  const wrong = NAMES.filter((_, i) => right[i] === 0), half = NAMES.filter((_, i) => right[i] > 0 && right[i] < 1);
  if (half.length) return `If it were ${word}, ${half[0]} would be half right, and a dragon never mixes fibs with truth.`;
  if (!wrong.length) return `If it were ${word}, nobody would be fibbing!`;
  if (wrong.length > 1) return `If it were ${word}, ${wrong.length === 3 ? 'all three dragons' : list(wrong)} would be fibbing.`;
  return `If it were ${word}, ${wrong[0]} would be the fibber. Check what the dragons say about each other.`;
}
