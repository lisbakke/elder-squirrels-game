// Counts which games are opened and finished, and for how long, so the family can see what is enjoyed.
// Only totals per day leave the phone: no names, no answers, no diary, and nothing that tells phones apart.
import { COUNTER } from './config.js';
import { version } from './update.js';

const TICK = 5, IDLE = 180000, AWAY = 30 * 60000;
const pad = (n) => String(n).padStart(2, '0');
export const localDay = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

// The totals waiting to be sent. The village itself goes by the name ''.
export function tally() {
  let games = {};
  return {
    add(game, what, n = 1) { (games[game] ??= { opens: 0, finishes: 0, seconds: 0 })[what] += n; },
    take() { const out = games; games = {}; return Object.keys(out).length ? out : null; },
  };
}

// Opening the page with #dont-count at the end leaves this browser out, and #count puts it back.
function choice(app) {
  const said = { '#dont-count': true, '#count': false }[location.hash];
  if (said !== undefined) {
    localStorage.setItem(`${app}:uncounted`, said ? '1' : '');
    const note = document.createElement('p');
    note.textContent = said ? 'Play in this browser is not counted.' : 'Play in this browser is counted again.';
    note.style.cssText = 'position:fixed;z-index:99;left:16px;right:16px;top:40%;margin:0;padding:16px;border-radius:16px;background:#fff;color:#222;font:700 18px sans-serif;text-align:center';
    document.body.append(note);
    addEventListener('pointerdown', () => note.remove(), { once: true }); // it stays through a slow start
  }
  return !localStorage.getItem(`${app}:uncounted`);
}

export function countPlays(app) {
  const nothing = { open() {}, finish() {}, leave() {} };
  let wanted = false;
  try { wanted = choice(app); } catch { /* no storage, so no way to be left out: do not count */ }
  if (!COUNTER || !version || !wanted || window.self !== window.top) return nothing;

  const sums = tally();
  let playing = '', day = localDay(), touched = Date.now();
  const send = () => {
    const games = sums.take();
    if (!games) return;
    const body = JSON.stringify({ app, day, games });
    try { if (!navigator.sendBeacon(COUNTER, body)) throw 0; } catch { fetch(COUNTER, { method: 'POST', mode: 'no-cors', keepalive: true, body }).catch(() => {}); }
  };
  // What was gathered before midnight belongs to the day before.
  const add = (...a) => { const now = localDay(); if (now !== day) { send(); day = now; } sums.add(...a); };

  // A visit is coming back after half an hour or more, so a refresh is not a second one.
  const seen = `${app}:last-seen`;
  const mark = () => { try { localStorage.setItem(seen, Date.now()); } catch { /* fine */ } };
  const visit = () => {
    if (Date.now() - Number(localStorage.getItem(seen) || 0) > AWAY) { add('', 'opens'); send(); }
    mark();
  };
  for (const kind of ['pointerdown', 'keydown']) addEventListener(kind, () => { touched = Date.now(); }, true);
  // Time counts while the page is showing and somebody has touched it in the last three minutes.
  setInterval(() => { if (!document.hidden && Date.now() - touched < IDLE) { add(playing, 'seconds', TICK); mark(); } }, TICK * 1000);
  document.addEventListener('visibilitychange', () => { if (document.hidden) send(); else { touched = Date.now(); visit(); } });
  addEventListener('pagehide', send);
  visit();
  return {
    open(game) { playing = game; add(game, 'opens'); },
    finish(game) { add(game, 'finishes'); },
    leave() { playing = ''; send(); },
  };
}
