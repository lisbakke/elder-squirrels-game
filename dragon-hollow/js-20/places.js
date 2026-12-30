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
