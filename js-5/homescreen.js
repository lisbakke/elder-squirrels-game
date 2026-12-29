// Opening the game from the home screen keeps saves safer than a browser tab does.
// On an iPhone, the home screen game has its own saves, separate from Safari's.
const ua = typeof navigator === 'undefined' ? '' : navigator.userAgent;
const apple = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
const android = /Android/.test(ua);
let offer = null;

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); offer = e; });
}

const installed = () => navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
// Only on a phone or tablet, in a browser tab of the game's own.
export const canAdd = () => (apple || android) && !window.claude && window.self === window.top && !installed();
export const startsFresh = () => apple;

export const steps = () => (apple
  ? ['Tap the Share button, a square with an arrow pointing up. If you do not see it, tap the three dots first.', 'Scroll down and tap "Add to Home Screen", then "Add".', 'Open Squirrels from your home screen from now on.']
  : ['Tap the three dots at the top of the browser.', 'Tap "Add to Home screen" or "Install", and say yes.', 'Open Squirrels from your home screen from now on.']);

// Some browsers can do it with one button. Resolves true once the game is added.
export const oneTap = () => !!offer;
export async function add() {
  const asked = offer;
  offer = null;
  if (!asked) return false;
  await asked.prompt();
  return (await asked.userChoice).outcome === 'accepted';
}
