// The diary is kept in this browser and, where the page is allowed to, privately in the
// player's own account, because a browser may forget things before the week is out.
import { dayNumber } from './util.js';
import { recall, put, copied, holdOn } from './keepsafe.js';

const KEY = 'elder-squirrels:diary';
let data = { entries: [], draft: '', removed: [], ...recall(KEY) };
export const diary = data;

let shelf = null, linking = null, queue = Promise.resolve();
export const inAccount = () => !!shelf;

export function keep() {
  return put(KEY, data);
}

const body = ({ day, text, more, due, rev }) => ({ day, text, more, due, rev });
// One write at a time. An entry that does not get through is sent again on the next visit.
function send(entry) {
  if (!shelf) return Promise.resolve(false);
  queue = queue.then(async () => {
    try { await shelf.doc(entry.id).set(body(entry)); entry.sent = entry.rev; keep(); return true; } catch { shelf = null; return false; } // not allowed to write here, or out of reach
  });
  return queue;
}
function erase(id) {
  if (!shelf) return;
  queue = queue.then(async () => {
    try { await shelf.doc(id).delete(); data.removed = data.removed.filter((x) => x !== id); keep(); } catch { /* next visit */ }
  });
}

// Joins what the account holds with what this browser holds. The newer copy of a page wins.
export function merge(local, remote, removed) {
  const there = new Map(remote.map((e) => [e.id, e])), out = [];
  for (const e of local) {
    const r = there.get(e.id);
    there.delete(e.id);
    if (r) out.push(r.rev > e.rev ? { ...r, sent: r.rev } : { ...e, sent: r.rev });
    else if (!e.sent) out.push(e); // a page that was sent before and is gone was removed elsewhere
  }
  for (const r of there.values()) if (!removed.includes(r.id)) out.push({ ...r, sent: r.rev });
  return out.sort((a, b) => a.day - b.day || a.rev - b.rev);
}

export function connect() {
  linking ??= (async () => {
    const use = window.claude?.use;
    if (!use) return false;
    const [db, user] = await Promise.all([use('db'), use('user')]);
    const id = db && await user?.id();
    if (!id) return false;
    const mine = db.collection(`data/users/${id}`), snap = await mine.get();
    if (snap.metadata.fromCache) return false;
    const remote = snap.docs.map((d) => ({ ...d.data(), id: d.id })).filter((e) => typeof e.text === 'string' && Number.isFinite(e.day) && Number.isFinite(e.due));
    data.entries = merge(data.entries, remote, data.removed);
    keep();
    shelf = mine;
    for (const gone of [...data.removed]) erase(gone);
    const sent = await Promise.all(data.entries.filter((e) => e.sent !== e.rev).map(send));
    // Not allowed to write: the browser's own copy is all there is.
    if (sent.includes(false)) shelf = null;
    return true;
  })().catch(() => false);
  return linking;
}

// Asked after a week. Remembered: again in three weeks. Forgotten: again in three days.
export async function write(text, more, now = dayNumber()) {
  const rev = Date.now(), entry = { id: `${now}-${Math.random().toString(36).slice(2, 10)}`, day: now, text, more, due: now + 7, rev };
  data.entries.push(entry);
  data.draft = '';
  holdOn();
  const here = keep() || await copied(), there = await Promise.race([send(entry), new Promise((r) => setTimeout(r, 6000, false))]);
  return here || there;
}
export function settle(entry, remembered, now = dayNumber()) {
  entry.due = now + (remembered ? 21 : 3);
  entry.rev = Date.now();
  keep();
  send(entry);
}
export const due = (now = dayNumber()) => data.entries.filter((e) => e.due <= now).sort((a, b) => a.due - b.due);
export function remove(id) {
  data.entries = data.entries.filter((e) => e.id !== id);
  data.removed.push(id);
  keep();
  erase(id);
}
