// Saves live in this browser twice: in localStorage, and copied to IndexedDB.
// If one of them goes missing, the other still has everything.
const KEYS = ['elder-squirrels:v1', 'elder-squirrels:diary'];
const found = {}, unread = new Set();
let queue = Promise.resolve(true);

function shelf(mode, work) {
  return new Promise((ok, no) => {
    const asked = indexedDB.open('elder-squirrels', 1);
    asked.onupgradeneeded = () => asked.result.createObjectStore('saves');
    asked.onerror = () => no(asked.error);
    asked.onsuccess = () => {
      const db = asked.result;
      try {
        const deal = db.transaction('saves', mode), got = work(deal.objectStore('saves'));
        deal.oncomplete = () => { db.close(); ok(got.result); };
        deal.onabort = deal.onerror = () => { db.close(); no(deal.error); };
      } catch (e) { db.close(); no(e); }
    };
  });
}
const inTime = (promise, ms) => Promise.race([promise, new Promise((_, no) => setTimeout(no, ms, new Error('slow')))]);
const mirror = (key, text) => (queue = queue.then(() => inTime(shelf('readwrite', (s) => s.put(text, key)), 4000)).then(() => true, () => false));

if (typeof window !== 'undefined') {
  await Promise.all(KEYS.map(async (key) => {
    try { found[key] = localStorage.getItem(key); } catch { /* no localStorage here */ }
    if (found[key]) return void mirror(key, found[key]);
    try {
      found[key] = await inTime(shelf('readonly', (s) => s.get(key)), 4000);
      if (found[key]) try { localStorage.setItem(key, found[key]); } catch { /* the copy will do */ }
    } catch { unread.add(key); } // there may be a copy we could not see, so never write over it
  }));
}

export function recall(key) {
  try { return JSON.parse(found[key]) ?? null; } catch { return null; }
}

// Answers at once whether localStorage took it. `copied` answers for the second copy.
export function put(key, value) {
  const text = JSON.stringify(value);
  if (typeof window !== 'undefined' && !unread.has(key)) mirror(key, text);
  try { localStorage.setItem(key, text); return true; } catch { return false; }
}
export const copied = () => queue;

// Asks the browser not to clear these saves when it tidies up.
export function holdOn() {
  try { navigator.storage?.persist?.().catch(() => {}); } catch { /* it was only a request */ }
}
