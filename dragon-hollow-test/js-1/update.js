// Every publish gets the next whole number, stamped into the page by tools/publish.sh.
// A phone can keep the game in memory for days, so it looks for a newer version by itself.
export const versionIn = (html) => Number(/<meta name="version" content="(\d+)">/.exec(html)?.[1] ?? 0);

const TRIED = 'dragon-hollow-test:tried';
export const version = typeof document === 'undefined' ? 0 : Number(document.querySelector('meta[name="version"]')?.content || 0);
export const versionLabel = version ? `Version ${version}` : 'Unpublished copy';

// The page is refreshed only when `quiet()` says nothing is going on, and after `settled()`,
// which waits for saves to be written. Until then the newer version waits.
export function keepUpToDate(quiet, settled) {
  if (!version || window.self !== window.top) return; // a copy on a workbench, or inside another page
  let looking = false, timer = null, lastTouch = -Infinity;
  addEventListener('pointerdown', () => { lastTouch = performance.now(); }, true);
  addEventListener('keydown', () => { lastTouch = performance.now(); }, true);

  // Not under a moving finger: two seconds without a touch.
  const ready = () => !document.hidden && quiet() && performance.now() - lastTouch > 2000;
  const swap = async (next) => {
    if (!ready()) return;
    await settled();
    if (!ready()) return;
    // Once per version, so a page that somehow stays old cannot go round in circles.
    try {
      if (Number(sessionStorage.getItem(TRIED)) >= next) return void clearInterval(timer);
      sessionStorage.setItem(TRIED, next);
    } catch { return void clearInterval(timer); }
    clearInterval(timer);
    location.reload();
  };

  const look = async () => {
    if (looking || document.hidden) return;
    looking = true;
    try {
      // This also puts the new page in the browser's cache, which is what the reload will find.
      const page = await fetch(location.href, { cache: 'reload', signal: AbortSignal.timeout?.(10000) });
      const next = page.ok ? versionIn(await page.text()) : 0;
      if (next > version) {
        clearInterval(timer);
        timer = setInterval(swap, 500, next);
        swap(next);
      }
    } catch { /* no connection: play on, and look again next time */ }
    looking = false;
  };
  document.addEventListener('visibilitychange', look);
  addEventListener('pageshow', (e) => { if (e.persisted) look(); });
  look();
}
