// The Rune Doors: gems in a row, carvings that tell where they go, and letters that nobody has read for a hundred winters.

export const GEMS = { RUBY: '#e8415a', PEARL: '#fff3ea', AMBER: '#ffab2e', TOPAZ: '#ffdf4a', JADE: '#4fc08a', ONYX: '#453f5c', GARNET: '#a8324f', EMERALD: '#23a05f', SAPPHIRE: '#3f74e0', DIAMOND: '#c9f1ff', QUARTZ: '#ffb6d9', CORAL: '#ff8566' };
const NAMES = Object.keys(GEMS);

// What a carving can say. `at` finds a gem's place in the row, counted from the left.
const near = (at, a, b) => Math.abs(at(a) - at(b)) === 1;
export const SAYINGS = {
  left: { text: '{A} IS SOMEWHERE LEFT OF {B}', holds: (at, n, a, b) => at(a) < at(b) },
  just: { text: '{A} IS JUST LEFT OF {B}', holds: (at, n, a, b) => at(a) + 1 === at(b) },
  touch: { text: '{A} TOUCHES {B}', holds: (at, n, a, b) => near(at, a, b) },
  apart: { text: '{A} DOES NOT TOUCH {B}', holds: (at, n, a, b) => !near(at, a, b) },
  end: { text: '{A} IS AT ONE END', holds: (at, n, a) => at(a) === 0 || at(a) === n - 1 },
  inner: { text: '{A} IS NOT AT AN END', holds: (at, n, a) => at(a) > 0 && at(a) < n - 1 },
  between: { text: '{A} IS SOMEWHERE BETWEEN {B} AND {C}', holds: (at, n, a, b, c) => (at(a) - at(b)) * (at(a) - at(c)) < 0 },
  gap: { text: 'JUST ONE GEM IS BETWEEN {A} AND {B}', holds: (at, n, a, b) => Math.abs(at(a) - at(b)) === 2 },
  one: { text: '{A} TOUCHES {B} OR {C} BUT NOT BOTH', holds: (at, n, a, b, c) => near(at, a, b) !== near(at, a, c) },
  closer: { text: '{A} IS CLOSER TO {B} THAN TO {C}', holds: (at, n, a, b, c) => Math.abs(at(a) - at(b)) < Math.abs(at(a) - at(c)) },
};
const SIZE = { left: 2, just: 2, touch: 2, apart: 2, end: 1, inner: 1, between: 3, gap: 2, one: 3, closer: 3 };
const EVEN = ['touch', 'apart', 'gap']; // A and B can trade places without changing what it says
export const wordsOf = ({ kind, who }) => SAYINGS[kind].text.replace(/\{([ABC])\}/g, (_, c) => who['ABC'.indexOf(c)]).split(' ');
export const holds = (row, { kind, who }) => SAYINGS[kind].holds((g) => row.indexOf(g), row.length, ...who);

const orders = {};
function perms(n) {
  if (orders[n]) return orders[n];
  const out = [], go = (row, left) => { if (!left.length) out.push(row); left.forEach((x, i) => go([...row, x], left.filter((_, k) => k !== i))); };
  go([], Array.from({ length: n }, (_, i) => i));
  return (orders[n] = out);
}
export const solutions = ({ gems, says }) => perms(gems.length).map((p) => p.map((i) => gems[i])).filter((row) => says.every((s) => holds(row, s)));

// Which gem could each carved name be? Lengths, repeated letters, letters shared between names, and any letters
// she has read already must all agree. A door is only fair when there is just one way.
export function readings(names, gems, known = new Set()) {
  let found = 0;
  const go = (i, used, map, back) => {
    if (found > 1) return;
    if (i === names.length) { found++; return; }
    for (const g of gems) {
      if (used.includes(g) || g.length !== names[i].length) continue;
      const m = { ...map }, b = { ...back };
      let ok = true;
      for (let k = 0; ok && k < g.length; k++) {
        const real = names[i][k], guess = g[k];
        if ((known.has(real) || known.has(guess)) && real !== guess) ok = false;
        else if ((m[real] ?? guess) !== guess || (b[guess] ?? real) !== real) ok = false;
        else { m[real] = guess; b[guess] = real; }
      }
      if (ok) go(i + 1, [...used, g], m, b);
    }
  };
  go(0, [], {}, {});
  return found;
}

function makeSays(r, row, most) {
  const n = row.length, all = [];
  for (const kind of Object.keys(SAYINGS)) {
    if (n < 5 && (kind === 'one' || kind === 'closer')) continue;
    for (const a of row) {
      if (SIZE[kind] === 1) { all.push({ kind, who: [a] }); continue; }
      for (const b of row) {
        if (a === b || (EVEN.includes(kind) && a > b)) continue;
        if (SIZE[kind] === 2) { all.push({ kind, who: [a, b] }); continue; }
        for (const c of row) if (c !== a && c !== b && (kind === 'closer' || b < c)) all.push({ kind, who: [a, b, c] });
      }
    }
  }
  const true_ = r.shuffle(all.filter((s) => holds(row, s)));
  let left = perms(n).map((p) => p.map((i) => row[i])), says = [];
  const kinds = {};
  while (left.length > 1) {
    // Something that helps, but not too much at once, and not always the same kind of thing.
    const some = true_.filter((s) => (kinds[s.kind] ?? 0) < (s.kind === 'just' ? 1 : 2) && !says.includes(s)).slice(0, 14)
      .map((s) => [s, left.filter((o) => holds(o, s)).length]).filter(([, k]) => k < left.length);
    if (!some.length) return null;
    some.sort((a, b) => Math.abs(a[1] / left.length - 0.36) - Math.abs(b[1] / left.length - 0.36));
    const [s] = some[r.int(Math.min(3, some.length))];
    says.push(s);
    kinds[s.kind] = (kinds[s.kind] ?? 0) + 1;
    left = left.filter((o) => holds(o, s));
    true_.push(...true_.splice(0, 7));
  }
  // Every carving has to matter.
  for (const s of [...says]) { const rest = says.filter((x) => x !== s); if (solutions({ gems: row, says: rest }).length === 1) says = rest; }
  return says.length <= most ? r.shuffle(says) : null;
}

// How much is carved in runes: only the names, then the telling words too, and on the last door everything.
const TELLING = /^(LEFT|JUST|TOUCHES|TOUCH|END|BETWEEN|CLOSER|NOT|ONE)$/;
export const carved = (word, door) => door === 2 || word in GEMS || (door === 1 && TELLING.test(word));

const SIZES = [[3, 4, 4], [4, 4, 5], [4, 5, 5], [4, 5, 6]];
// `r` is a seeded rng from util.js, so the same game comes back when she does.
export function makeDoors(r, level) {
  const known = new Set(), doors = [], had = [];
  SIZES[level].forEach((n, d) => {
    for (;;) {
      // Names she has not had come first, so the last doors still have something new to read.
      const pool = r.shuffle(NAMES).sort((a, b) => had.filter((x) => x === a).length - had.filter((x) => x === b).length);
      const row = r.shuffle(pool.slice(0, n)), says = makeSays(r, row, d === 2 ? 5 : 6);
      if (!says) continue;
      const named = [...new Set(says.flatMap((s) => s.who))];
      if (named.length < n - 1 || readings(named, row, known) !== 1) continue;
      doors.push({ gems: r.shuffle(row), row, says });
      had.push(...row);
      for (const s of says) for (const w of wordsOf(s)) if (carved(w, d)) [...w].forEach((c) => known.add(c));
      return;
    }
  });
  return doors;
}
// Which rune stands for which letter: a new alphabet every time.
export const alphabet = (r) => { const order = r.shuffle(Array.from({ length: 26 }, (_, i) => i)); return Object.fromEntries([...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((c, i) => [c, order[i]])); };

// Strokes for 26 runes, in a box 10 wide and 14 high.
export const STROKES = ['M3 1V13M3 2L8 5M3 6L8 9', 'M2 13V4L8 1V13', 'M3 1V13M3 4L8 7L3 10', 'M3 1V13M3 1L8 5L3 8', 'M3 1V13M3 1L8 4L3 7L8 13', 'M8 1L3 7L8 13', 'M1 1L9 13M9 1L1 13', 'M2 13V1L8 6V1', 'M2 1V13M8 1V13M2 5L8 9', 'M5 1V13M1 5L9 9', 'M5 1V13', 'M7 1L2 5L8 9L3 13', 'M5 1V13M5 6L1 1M5 6L9 1', 'M3 1V13M3 1L8 5M3 13L8 9', 'M5 1V13M5 13L1 8M5 13L9 8', 'M5 1V13M5 1L1 6M5 1L9 6', 'M3 1V13M3 1L8 4L3 7L8 10L3 13', 'M2 13V1L5 5L8 1V13', 'M2 1V13M8 1V13M2 1L8 7M8 1L2 7', 'M3 13V1L8 5', 'M5 1L9 7L5 13L1 7Z', 'M5 1L9 5L1 13M5 1L1 5L9 13', 'M2 1V13M8 1V13M2 1L8 13M8 1L2 13', 'M1 4H9M5 1V13M1 10H9', 'M2 1H8L2 13H8', 'M5 1V13M5 7L9 3M5 7L1 11M2 13H8'];
