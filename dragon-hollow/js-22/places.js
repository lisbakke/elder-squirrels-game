// The locked places of the hollow. Somebody locked them long ago, and they open for clever deeds, not for a key.
// Each has a secret game of its own. A place that has opened stays open.
const total = (o) => Object.values(o).reduce((n, k) => n + k, 0);

export const PLACES = [
  {
    id: 'library', name: 'Sunken library', at: [-8.7, 9.7], game: 'books',
    locked: 'A whole library lies at the bottom of this pond. It sank when nobody asked it anything anymore. Whoever locked it left a mark on the roof, and it only comes up for clever deeds.',
    deed: 'Finish 3 perfect games, of any kind',
    seals: (store) => Array.from({ length: 3 }, (_, i) => ({ name: `Perfect game ${i + 1}`, done: total(store.perfects) > i })),
    opened: 'The pond is bubbling, and up it comes! Inky the librarian has kept every book safe down there, but they are all soaking wet.',
    spotted: 'Something is poking out of the pond by the path, and it has a strange mark on it. It looks locked. Fly over and see!',
  },
  {
    id: 'vault', name: 'Rune vault', at: [-1.4, -12], game: 'runes',
    locked: 'A great stone door, with five dark gems around it and a strange mark in the middle. Whoever locked this wanted somebody to work things out.',
    deed: 'Finish one perfect game of each kind', named: true,
    seals: (store) => [['word', 'Fire Word'], ['trail', 'Treasure Trail'], ['hoards', 'Dragon Hoards'], ['fibs', 'Fibbing Dragon'], ['chess', 'Dragon Chess']].map(([id, name]) => ({ name, done: !!store.perfects[id] })),
    opened: 'All five gems are glowing, and the stone slides away! Something is standing just inside. It has been guarding this door for so long that moss grew on it.',
    spotted: 'There is a stone door at the back of the hollow, behind the nest. It has no handle and no keyhole, only five dark gems and that same strange mark.',
  },
];
export const placeOf = (id) => PLACES.find((p) => p.id === id);
export const isOpen = (game, store) => !game.place || store.opened.includes(game.place);
export const deedDone = (place, store) => place.seals(store).every((s) => s.done);
// The first one that has been earned and has not opened yet.
export const readyPlace = (store) => PLACES.find((p) => !store.opened.includes(p.id) && deedDone(p, store));
export const sealsLeft = (place, store) => place.seals(store).filter((s) => !s.done).length;

// Saves from before there were places: the perfect games a Legendary egg had counted are counted here too.
export function countPerfects(quests) {
  const out = {};
  for (const q of Object.values(quests ?? {})) for (const [game, n] of Object.entries(q)) out[game] = (out[game] ?? 0) + n;
  return out;
}
