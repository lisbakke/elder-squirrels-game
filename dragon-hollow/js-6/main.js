// Ties the hollow, the word games and the egg together.
import { Hollow } from './hollow.js';
import { BABIES, COATS } from './dragon.js';
import { el, plural } from './util.js';
import { store, save, deal } from './store.js';
import { sfx, wake, setPlaying, soundChanged, nearSpring } from './sound.js';
import { keepUpToDate, versionLabel } from './update.js';
import { canAdd, startsFresh, steps, oneTap, add } from './homescreen.js';
import fireword from './fireword.js';
import trail from './trail.js';
import hoards from './hoards.js';
import fibber from './fibber.js';

const $ = (id) => document.getElementById(id);
const GAMES = [fireword, trail, hoards, fibber];
const WARMTH = 3; // different games it takes to hatch an egg
const BY_HOST = Object.fromEntries(GAMES.map((g) => [g.host, g]));
const LEVELS = ['Hatchling', 'Flyer', 'Fire-breather', 'Legendary'];
const JOKES = [
  'Why do dragons sleep all day? So they can stay up and fight knights!',
  'What do you call a dragon who will not stop talking? A drag-on!',
  'What is a dragon\'s favorite snack? Anything with fire crackers!',
  'Why did the dragon eat the lamp? He wanted a light lunch!',
  'How do you know a dragon has been in your fridge? There are claw marks in the butter!',
  'What do you get when a dragon sneezes? Out of the way!',
  'Why was the baby dragon bad at hide and seek? Smoke kept coming out of the cupboard!',
  'What time is it when a dragon sits on your fence? Time to get a new fence!',
  'Why are dragons such good storytellers? They all have long tails!',
  'What do you call a dragon in the snow? Very, very brave. Or lost!',
];
const PURRS = ['did a loop the loop and landed in a bush!', 'tried to breathe fire and burped a bubble!', 'found a shiny pebble and wants you to have it!', 'is pretending to be a rock. Shh!', 'wants to fly just like you one day!', 'would like a snack, please!', 'counted all its toes and still has every one!', 'is chasing its own tail. It is winning!'];

let world, active = null, chat = 0;
const pic = (id) => world.picture(id);
const eggNow = () => (store.babies.length < BABIES.length ? store.babies.length : -1);

function refresh() {
  const hour = new Date().getHours();
  $('hello').textContent = hour < 12 ? 'Good morning!' : hour < 17 ? 'Good afternoon!' : 'Good evening!';
  $('date').textContent = store.babies.length ? `${plural(store.babies.length, 'dragon')} hatched` : 'An egg is waiting';
  // A game she has never finished comes first, then the four take turns.
  const egg = eggNow(), open = egg >= 0 ? GAMES.filter((g) => !store.warm.includes(g.id)) : GAMES;
  const next = open.find((g) => !store.played[g.id]) ?? open[(egg >= 0 ? store.babies.length : store.flowers) % open.length];
  $('warm').replaceChildren(...Array.from({ length: WARMTH }, (_, i) => el(`span.flame${i < store.warm.length ? '.lit' : ''}`)));
  $('warm').setAttribute('aria-label', `${store.warm.length} of ${WARMTH} flames lit`);
  $('status').textContent = egg < 0 ? 'Every egg has hatched! Play anything you like.' : ['Play any three games to hatch the egg!', 'The egg is getting warm. Two to go!', 'The egg is wobbling! One to go!'][store.warm.length] ?? '';
  $('next').textContent = next.task;
  $('next').onclick = () => { wake(); sfx.tap(); go(next.host); };
  for (const [id, label] of Object.entries(world.labels)) label.classList.toggle('calling', id === next.host);
}

function makeLabels() {
  $('labels').replaceChildren();
  world.labels = {};
  for (const [id, who] of Object.entries(world.people)) {
    const label = el(`div.label${who.baby === undefined ? '' : '.tiny'}`, {}, who.name);
    $('labels').append(label);
    world.labels[id] = label;
  }
}

function placeLabels() {
  for (const [id, label] of Object.entries(world.labels)) {
    const g = world.people[id]?.group;
    if (!g) continue;
    const p = g.position.clone();
    p.y += g.userData.height + 0.3;
    const s = world.screenOf(p);
    label.style.transform = `translate(${s.x}px,${s.y}px) translate(-50%,-100%)`;
    label.classList.toggle('hidden', !s.shown || !!world.focusOn);
  }
}

// ---------- talking ----------

function talk({ face, name, text, more = [], yes, no, then, other }) {
  const close = () => { $('talk').close(); world.focus(null); document.body.classList.remove('watching'); };
  document.body.classList.add('watching');
  $('talk').oncancel = (e) => { if (!no) e.preventDefault(); else { world.focus(null); document.body.classList.remove('watching'); other?.(); } };
  $('talk').replaceChildren(
    el('img.face', { src: pic(face), alt: '' }), el('h2', { tabIndex: -1, autofocus: true }, name), el('p', {}, text), ...more,
    el('div.answers', {},
      yes && el('button.big', { type: 'button', onclick: () => { wake(); sfx.tap(); close(); then?.(); } }, yes),
      no && el('button.plain.big', { type: 'button', onclick: () => { close(); other?.(); } }, no)),
  );
  $('talk').showModal();
}

function go(id) {
  if (active) return;
  const who = world.people[id];
  $('panel').classList.add('walking');
  $('status').textContent = `Flying to ${who.name}...`;
  world.visit(id, () => {
    $('panel').classList.remove('walking');
    refresh();
    world.focusHost(id);
    who.hop = 1;
    sfx.greet(id, who.group.userData.kind);
    if (BY_HOST[id]) meet(BY_HOST[id]);
    else if (id === 'hazel') keeper();
    else if (id === 'walnut') joke();
    else visitBaby(who);
  });
}

function meet(game) {
  const saved = store.progress[game.id];
  talk({ face: game.host, name: world.people[game.host].name, text: saved ? 'You came back! We were in the middle of this one. Shall we carry on?' : game.intro, yes: saved ? 'Carry on' : 'Let\'s play!', no: 'Not now', then: () => play(game) });
}

function keeper() {
  const left = WARMTH - store.warm.length, egg = eggNow();
  talk({
    face: egg < 0 ? 'hazel' : `egg${egg}`, name: 'Hazel, keeper of the eggs',
    text: egg < 0 ? 'You hatched every egg in the hollow! I have never seen so many happy dragons.' : `A dragon egg warms up when somebody thinks hard nearby. Finish ${left === WARMTH ? 'any three different games' : plural(left, 'more game')} and this one will hatch!`,
    yes: 'See my dragons', no: 'Back to the hollow', then: openDragons,
  });
}
function joke() {
  talk({ face: 'walnut', name: 'Walnut', text: JOKES[chat++ % JOKES.length], yes: 'Tell me another!', no: 'Ha! Bye, Walnut', then: () => { world.focusHost('walnut'); joke(); } });
}
function visitBaby(who) {
  talk({ face: who.id, name: who.name, text: `${who.name} ${PURRS[(who.baby + chat++) % PURRS.length]}`, yes: 'Pat, pat!', no: 'Change the name', then: () => { who.hop = 1; sfx.pat(); }, other: () => nameIt(who.baby, who.name, () => {}) });
}

// ---------- playing ----------

function play(game) {
  let run = store.progress[game.id];
  if (!run) run = { level: store.level, state: game.create(deal(game.id, game.puzzles, store.level).key, store.level) };
  let over = false, next = null, timer;
  const body = el('div.body'), goal = el('p.goal'), note = el('p.note', { role: 'status' }), progress = el('span.progress');
  const ctx = {
    body, sfx, pic, state: run.state, level: run.level,
    // Catching a fibber: one more flower in the hollow, and a tally to be proud of.
    caught: () => { store.flowers++; store.caught++; return store.caught; },
    save: () => { if (!over) { store.progress[game.id] = run; save(); } },
    goal: (t) => { goal.textContent = t; },
    progress: (t) => { progress.textContent = t; },
    say: (t) => {
      if (!t) return;
      note.textContent = t;
      note.classList.add('show');
      clearTimeout(timer);
      timer = setTimeout(() => note.classList.remove('show'), 4000);
    },
    // Reaching the end warms the egg, win or not. With `stay`, the board is hers to look at until she taps.
    done: (text, won = true, stay = null) => {
      if (over) return;
      over = true;
      delete store.progress[game.id];
      store.played[game.id] = [...new Set([...(store.played[game.id] ?? []), run.state.key])];
      const news = !store.warm.includes(game.id) && eggNow() >= 0;
      if (news) store.warm.push(game.id);
      store.flowers++;
      save();
      if (won) sfx.win(); else sfx.sigh();
      const end = () => finish(game, text, won, news);
      if (stay) { next = end; stay.replaceChildren(el('button.big', { type: 'button', onclick: () => { wake(); sfx.tap(); end(); } }, 'Continue')); } else setTimeout(end, won ? 1500 : 2600);
    },
  };
  $('puzzle').onpointerdown = () => note.classList.remove('show');
  $('puzzle').replaceChildren(
    el('header', {}, el('button.small', { type: 'button', onclick: () => { if (!over) leave(); else next?.(); } }, 'Village'), el('div.what', {}, el('h1', {}, game.title), progress), el('button.small.hint', { type: 'button', onclick: () => { wake(); if (!over) active?.hint(); } }, 'Hint')),
    el('div.asks', {}, goal), note, body,
  );
  document.body.classList.add('playing');
  world.paused = true;
  setPlaying(true);
  active = {};
  active = game.mount(ctx);
}

function leave() {
  active = null;
  $('puzzle').replaceChildren();
  document.body.classList.remove('playing');
  world.paused = false;
  setPlaying(false);
  world.last = performance.now();
  refresh();
}

function finish(game, text, won, news) {
  if (!active) return;
  leave();
  world.setFlowers(store.flowers);
  world.nudgePlayer();
  const ready = store.warm.length >= WARMTH, left = WARMTH - store.warm.length;
  world.focusHost(game.host);
  world.people[game.host].hop = 1;
  const heads = won ? ['Roarsome!', 'Blazing brilliant!', 'You did it!', 'Dragon-tastic!'] : ['Good try!', 'So close!'];
  talk({
    face: game.host, name: heads[store.flowers % heads.length],
    text: `${text}${news && !ready ? ` The egg feels warmer! ${left === 1 ? 'One more game' : 'Two more games'} to go.` : ''}`,
    yes: ready ? 'What is that noise?' : 'Play another', no: ready ? null : 'Back to the hollow',
    then: () => (ready ? hatch() : play(game)), other: refresh,
  });
}

// ---------- the egg ----------

function hatch() {
  const i = eggNow();
  document.body.classList.add('watching');
  world.focus(world.nestPoint, 0.62);
  sfx.crack();
  setTimeout(() => sfx.crack(), 1100);
  setTimeout(() => sfx.hatch(), 2200);
  world.hatch(i, () => nameIt(i, BABIES[i].name, (name) => {
    store.babies.push({ i, name });
    store.warm = [];
    save();
    world.endHatch();
    world.setBabies(store.babies);
    world.setEgg(eggNow());
    makeLabels();
    refresh();
    world.nudgePlayer();
    const kid = world.people['baby' + i];
    world.focus(kid.group.position, 0.66);
    kid.hop = 1;
    talk({ face: 'baby' + i, name: `Welcome, ${name}!`, text: eggNow() < 0 ? `${name} was the very last egg. You hatched them all!` : `${name} has moved into the hollow, and Hazel has found a new egg.`, yes: 'Hooray!', then: refresh });
  }));
}

function nameIt(i, was, then) {
  const box = el('input.answer', { id: 'name', value: was, maxLength: 12, autocomplete: 'off', spellcheck: false, 'aria-label': 'Name' });
  box.onfocus = () => box.select();
  const give = () => {
    const name = box.value.trim() || was, kept = store.babies.find((b) => b.i === i);
    if (kept) { kept.name = name; save(); world.people['baby' + i].name = name; makeLabels(); refresh(); }
    then(name);
  };
  box.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); $('talk').querySelector('.answers .big').click(); } };
  talk({ face: 'baby' + i, name: store.babies.some((b) => b.i === i) ? 'A new name?' : 'It hatched!', text: 'What shall we call this little dragon?', more: [box], yes: 'That is the one!', then: give });
}

// ---------- sheets ----------

function sheet(title, ...content) {
  $('sheet').replaceChildren(el('header', {}, el('h2', {}, title), el('button.small', { type: 'button', onclick: () => $('sheet').close() }, 'Close')), ...content.flat().filter(Boolean));
  if (!$('sheet').open) $('sheet').showModal();
}
const option = (label, on, pick) => el(`button.option${on ? '.on' : ''}`, { type: 'button', 'aria-pressed': on, onclick: pick }, label);

function openDragons() {
  sheet('My dragons',
    el('p', {}, `${store.babies.length} of ${BABIES.length} hatched. Every egg needs three different games.`),
    el('div.brood', {}, BABIES.map((_, i) => {
      const mine = store.babies.find((b) => b.i === i);
      return el(`div.kid${mine ? '' : '.egg'}`, {}, el('img', { src: pic(mine ? 'baby' + i : 'egg' + i), alt: '' }), mine ? mine.name : i === eggNow() ? 'In the nest' : '?');
    })));
}

function openGames() {
  sheet('Games', el('div.shelf', {}, GAMES.map((g) => el('button.pick', { type: 'button', onclick: () => { wake(); sfx.tap(); $('sheet').close(); play(g); } },
    el('img', { src: pic(g.host), alt: '' }), el('span', {}, el('b', {}, g.title), store.progress[g.id] ? 'Carry on where you left off' : g.about)))));
}

function levelPicker(then) {
  return el('div.options.tall', {}, LEVELS.map((t, i) => option(t, store.level === i, () => { store.level = i; save(); sfx.good(); then(); })));
}
function openSettings() {
  const set = store.settings, sound = (on, birds) => () => { set.sound = on; set.ambience = birds; save(); soundChanged(); if (on) sfx.good(); openSettings(); };
  sheet('Settings',
    el('h3', {}, 'How tricky?'), levelPicker(openSettings), el('p.fine', {}, 'This changes the next puzzle you start.'),
    el('h3', {}, 'My dragon'),
    el('div.coats', {}, Object.entries(COATS).map(([id, c]) => el(`button.coat${store.coat === id ? '.on' : ''}`, { type: 'button', 'aria-pressed': store.coat === id, onclick: () => { store.coat = id; save(); world.setCoat(id); sfx.tap(); openSettings(); } }, el('img', { src: pic('coat-' + id), alt: '' }), c.name))),
    el('h3', {}, 'Sounds'), el('div.options', {}, option('On', set.sound && set.ambience, sound(true, true)), option('Just the games', set.sound && !set.ambience, sound(true, false)), option('Off', !set.sound, sound(false, set.ambience))),
    canAdd() && el('button.small.to-home', { type: 'button', onclick: () => { $('sheet').close(); homeScreen(); } }, 'Put this game on my Home Screen'),
    el('p.version', {}, versionLabel));
}

// An iPhone gives the Home Screen icon its own saves, and tidies away those of a page that is
// only visited now and then. So the icon comes first, before there are any dragons to lose.
function homeScreen() {
  const quick = oneTap();
  talk({
    face: 'coat-' + store.coat, name: 'Keep your dragons safe',
    text: `Put Dragon Hollow on your Home Screen, and your dragons will always be there.${startsFresh() ? ' Do it before you play, because the icon starts its own new game.' : ''}`,
    more: quick ? [] : [el('ol.steps', {}, steps().map((t) => el('li', {}, t)))],
    yes: quick ? 'Add it' : 'Got it', no: quick ? 'Not now' : null, then: () => { if (quick) add().catch(() => {}); refresh(); }, other: refresh,
  });
}

// ---------- start ----------

// Safari on an iPhone can take two quick taps for a request to zoom in, whatever the styles say.
// So the second tap is stopped there, and its button is pressed by hand. Pinching still works.
let tapped = -Infinity, from = [0, 0];
document.addEventListener('touchstart', (e) => { from = [e.touches[0].clientX, e.touches[0].clientY]; }, { passive: true });
document.addEventListener('touchend', (e) => {
  const at = e.changedTouches[0];
  if (e.touches.length || Math.hypot(at.clientX - from[0], at.clientY - from[1]) > 12) { tapped = -Infinity; return; }
  const quick = e.timeStamp - tapped < 500;
  tapped = e.timeStamp;
  if (!quick || !e.cancelable || e.target.closest?.('input')) return;
  e.preventDefault();
  e.target.closest?.('button')?.click();
}, { passive: false });

addEventListener('keydown', (e) => {
  if (!active?.key || document.querySelector('dialog[open]') || e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key === 'Backspace' ? 'ERASE' : e.key === 'Enter' ? 'ENTER' : e.key.toUpperCase();
  if (k === 'ENTER' && e.target.closest?.('button')) return;
  if (/^([A-Z]|ERASE|ENTER)$/.test(k)) { e.preventDefault(); active.key(k); }
});
document.addEventListener('visibilitychange', () => { if (!document.hidden && world) world.last = performance.now(); });

function welcome() {
  talk({ face: 'coat-' + store.coat, name: 'Welcome to Dragon Hollow!', text: 'Four dragons here love word games. Play any three to hatch the egg in the nest. Tap to fly, and drag to look around. Be warned: these puzzles are Legendary!', yes: 'Let\'s fly!', then: () => { store.met = true; save(); refresh(); if (canAdd()) homeScreen(); } });
}

async function start() {
  try {
    world = new Hollow($('world'), { flowers: store.flowers, coat: store.coat, babies: store.babies, next: eggNow() });
  } catch (error) {
    console.error(error);
    $('loading').replaceChildren(el('p', {}, 'The hollow could not be drawn here. Please try an up-to-date Safari or Chrome.'));
    return;
  }
  makeLabels();
  world.onFrame = placeLabels;
  world.onPerson = (who) => { wake(); sfx.tap(); go(who.id); };
  world.onStep = (_, toLava) => { sfx.wing(); nearSpring(toLava); };
  world.onGround = (x, y) => {
    wake();
    if ($('panel').classList.contains('walking')) { $('panel').classList.remove('walking'); refresh(); }
    const dot = el('i.step', { style: `left:${x}px;top:${y}px` });
    document.body.append(dot);
    setTimeout(() => dot.remove(), 700);
  };
  for (const [id, open] of [['dragons', openDragons], ['games', openGames], ['settings', openSettings]]) $(id).onclick = () => { wake(); sfx.tap(); open(); };
  refresh();
  await document.fonts?.ready;
  $('loading').remove();
  if (store.warm.length >= WARMTH) hatch(); // the page closed just before an egg hatched
  else if (!store.met) welcome();
  else try { navigator.storage?.persist?.().catch(() => {}); } catch { /* it was only a request */ }
  const busy = () => active || world.hatching || document.querySelector('dialog[open]') || document.body.classList.contains('watching') || $('panel').classList.contains('walking');
  keepUpToDate(() => !busy(), () => Promise.resolve());
}
start();
