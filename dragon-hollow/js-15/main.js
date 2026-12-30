// Ties the hollow, the word games and the egg together.
import { Hollow } from './hollow.js';
import { BABIES, COATS } from './dragon.js';
import { el, plural } from './util.js';
import { store, save, deal, growingIsNews } from './store.js';
import { STAGES, stageFor, gamesToGo, readyToGrow, newborn, favorite, worth, stillGrowing } from './growing.js';
import { sfx, wake, setPlaying, soundChanged, nearSpring } from './sound.js';
import { keepUpToDate, versionLabel } from './update.js';
import { canAdd, startsFresh, steps, oneTap, add } from './homescreen.js';
import { countPlays } from './plays.js';
import fireword from './fireword.js';
import trail from './trail.js';
import hoards from './hoards.js';
import fibber from './fibber.js';
import chess from './chess.js';

const $ = (id) => document.getElementById(id);
const GAMES = [fireword, trail, hoards, fibber, chess];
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
const PURRS = [['did a loop the loop and landed in a bush!', 'tried to breathe fire and burped a bubble!', 'found a shiny pebble and wants you to have it!', 'is pretending to be a rock. Shh!', 'wants to fly just like you one day!', 'would like a snack, please!', 'counted all its toes and still has every one!', 'is chasing its own tail. It is winning!'], [
  'can almost reach the top of the castle. Almost!', 'made a real flame today, and toasted a marshmallow!', 'is teaching the hatchlings to pounce!', 'practiced a scary roar. The flowers were very impressed!', 'flew all the way around the lava pool without a rest!', 'has new wings, and keeps bumping into things with them!', 'has started a treasure hoard. So far it is one spoon!',
], [
  'flew over the volcano this morning and brought you back a warm stone!', 'lit every lantern in the castle with one breath!', 'remembers being small enough to sit in a teacup!', 'lets the hatchlings slide down its tail!', 'bows its head, and all the crystals ring!', 'keeps watch over the nest at night, so Hazel can sleep!', 'can roar so loudly that the clouds move over!',
]];

const plays = countPlays('dragon-hollow');
let world, active = null, chat = 0;
const pic = (id) => world.picture(id);
const eggNow = () => (store.babies.length < BABIES.length ? store.babies.length : -1);

function refresh() {
  const hour = new Date().getHours();
  $('hello').textContent = hour < 12 ? 'Good morning!' : hour < 17 ? 'Good afternoon!' : 'Good evening!';
  const pal = kidOf(store.buddy);
  $('date').textContent = pal && pal.stage < 2 ? `${pal.name} is with you` : store.babies.length ? `${plural(store.babies.length, 'dragon')} hatched` : 'An egg is waiting';
  // A game she has never finished comes first, then they all take turns.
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

// Zoomed out, the names shrink, and one that would cover another steps aside until there is room.
function placeLabels() {
  const far = world.dist > 1.1 && !world.focusOn, scale = far ? Math.max(0.7, 1 / world.dist) : 1, taken = [];
  for (const [id, label] of Object.entries(world.labels)) {
    const g = world.people[id]?.group;
    if (!g) continue;
    const p = g.position.clone();
    p.y += g.userData.height + 0.3;
    const s = world.screenOf(p);
    let shown = s.shown && !world.focusOn;
    if (shown && far) {
      label.wide ??= label.textContent.length * 9 + 24;
      const w = label.wide * scale, h = 26 * scale;
      shown = taken.every(([x, y, u]) => Math.abs(x - s.x) > (u + w) / 2 || Math.abs(y - s.y) > h);
      if (shown) taken.push([s.x, s.y, w]);
    }
    label.style.transform = `translate(${s.x}px,${s.y}px) translate(-50%,-100%) scale(${scale})`;
    label.classList.toggle('hidden', !shown);
  }
}

// ---------- talking ----------

function talk({ face, name, text, more = [], yes, no, then, other, also }) {
  const close = () => { $('talk').close(); world.focus(null); document.body.classList.remove('watching'); };
  document.body.classList.add('watching');
  $('talk').oncancel = (e) => { if (!no) e.preventDefault(); else { world.focus(null); document.body.classList.remove('watching'); other?.(); } };
  $('talk').replaceChildren(
    el('img.face', { src: pic(face), alt: '' }), el('h2', { tabIndex: -1, autofocus: true }, name), el('p', {}, text), ...more,
    el('div.answers', {},
      yes && el('button.big', { type: 'button', onclick: () => { wake(); sfx.tap(); close(); then?.(); } }, yes),
      also && el('button.big.second', { type: 'button', onclick: () => { wake(); sfx.tap(); close(); also[1](); } }, also[0]),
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
    sfx.greet(id, who.group.userData.kind, who.stage);
    if (BY_HOST[id]) meet(BY_HOST[id]);
    else if (id === 'hazel') keeper();
    else if (id === 'walnut') joke();
    else visitBaby(kidOf(who.baby));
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
const kidOf = (i) => store.babies.find((b) => b.i === i);
const growth = (kid) => (gamesToGo(kid) > 0 ? `${STAGES[kid.stage]}. Needs ${plural(gamesToGo(kid), 'more game')} to grow, and loves ${GAMES.find((g) => g.id === favorite(kid.i)).title}, which counts double.` : 'Full grown.');
function visitBaby(kid) {
  const little = kid.stage < 2, mine = store.buddy === kid.i, flying = store.ride === kid.i, grown = kid.stage === 2, lines = PURRS[kid.stage];
  const pat = () => { const who = world.people['baby' + kid.i]; if (who) who.hop = 1; sfx.pat(); };
  talk({
    face: 'baby' + kid.i, name: kid.name, text: mine && little ? `${kid.name} is coming along with you!` : flying ? `${kid.name} loves flying with you!` : `${kid.name} ${lines[(kid.i + chat++) % lines.length]}`,
    more: [el('p.fine', {}, growth(kid))],
    yes: flying ? 'Keep flying' : grown ? `Fly on ${kid.name}!` : mine ? 'Pat, pat!' : 'Come along with me!', then: flying ? null : grown ? () => mountUp(kid.i) : mine ? pat : () => { bring(kid.i); sfx.pat(); },
    also: flying ? [`Back to my ${COATS[store.coat].name} dragon`, () => mountUp(null)] : grown || (little && !mine) ? ['Pat, pat!', pat] : null,
    no: 'Change the name', other: () => nameIt(kid.i, kid.name, () => {}),
  });
}

// ---------- playing ----------

function play(game) {
  let run = store.progress[game.id];
  if (!run) { const next = deal(game, store.level); run = { level: store.level, state: game.create(next.key, store.level, next) }; }
  let over = false, next = null, timer;
  const body = el('div.body'), goal = el('p.goal'), note = el('p.note', { role: 'status' }), progress = el('span.progress');
  const ctx = {
    body, sfx, pic, state: run.state, level: run.level,
    // Catching a fibber: one more flower in the hollow, and a tally to be proud of.
    chess: store.chess,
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
      plays.finish(game.id);
      delete store.progress[game.id];
      store.played[game.id] = [...new Set([...(store.played[game.id] ?? []), run.state.key])];
      const news = !store.warm.includes(game.id) && eggNow() >= 0;
      if (news) store.warm.push(game.id);
      store.flowers++;
      const pal = kidOf(store.buddy);
      if (pal && pal.stage < 2) pal.games += worth(pal, game.id); // however it went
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
  plays.open(game.id);
  active = {};
  active = game.mount(ctx);
}

function leave() {
  active = null;
  plays.leave();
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
  const growing = readyToGrow(store.babies).length, pal = kidOf(store.buddy);
  const cheer = !pal || pal.stage > 1 ? '' : growing ? ` And ${pal.name} feels strange...` : ` ${worth(pal, game.id) > 1 ? `${pal.name} loves this game, so it counted double!` : `${pal.name} is growing!`} ${plural(gamesToGo(pal), 'more game')} to go.`;
  const heads = won ? ['Roarsome!', 'Blazing brilliant!', 'You did it!', 'Dragon-tastic!'] : ['Good try!', 'So close!'];
  talk({
    face: game.host, name: heads[store.flowers % heads.length],
    text: `${text}${news && !ready ? ` The egg feels warmer! ${left === 1 ? 'One more game' : 'Two more games'} to go.` : ''}${ready ? '' : cheer}`,
    yes: ready ? 'What is that noise?' : growing ? 'Look, somebody is wiggling!' : 'Play another', no: ready || growing ? null : 'Back to the hollow',
    then: () => (ready ? hatch() : growing ? growUp() : play(game)), other: refresh,
  });
}

// ---------- growing up ----------

// Shows everybody who is ready at their new size, one at a time. If the page closes first, it happens next time.
function growUp() {
  const [kid] = readyToGrow(store.babies);
  if (!kid) { settle(); return; }
  const stage = stageFor(kid.games), who = world.people['baby' + kid.i];
  const news = () => {
    kid.stage = stage;
    save();
    world.setBabies(store.babies, store.buddy);
    makeLabels();
    refresh();
    world.nudgePlayer();
    const now = world.people['baby' + kid.i];
    if (now) { world.focus(now.group.position, stage === 2 ? 1 : 0.66); now.hop = 1; }
    talk({
      face: 'baby' + kid.i, name: stage === 2 ? `${kid.name} is full grown!` : `${kid.name} grew!`,
      text: stage === 2 ? `Behold! ${kid.name} is one of the great dragons of the hollow now, and big enough to carry you. Shall we fly?` : `${kid.name} is a youngster now. ${plural(gamesToGo(kid), 'more game')}, and ${kid.name} will be full grown!`,
      yes: stage === 2 ? `Fly on ${kid.name}!` : 'Hooray!', no: stage === 2 ? 'Not now' : null,
      then: () => { if (stage === 2) mountUp(kid.i); growUp(); }, other: growUp,
    });
    if (stage === 2) { store.rideTold = true; save(); }
  };
  document.body.classList.add('watching');
  world.focus(who.group.position, stage === 2 ? 1 : 0.66);
  sfx.grow(stage);
  world.grow(kid.i, stage, news);
}

// For somebody whose dragons were already here when dragons learned to grow. Everybody at once, so it is not a long wait.
function tellGrowing() {
  const grew = readyToGrow(store.babies);
  for (const kid of grew) kid.stage = stageFor(kid.games);
  save();
  if (grew.length) { world.setBabies(store.babies, store.buddy); makeLabels(); world.nudgePlayer(); }
  const face = (grew[0] ?? store.babies.at(-1)).i;
  talk({
    face: 'baby' + face, name: grew.length ? 'Your dragons grew!' : 'Your dragons can grow!',
    text: 'Dragons grow as you finish games, from hatchling to youngster to full grown.',
    more: grew.length ? [el('div.brood.grew', {}, grew.map((kid) => el('div.kid', {}, el('img', { src: pic('baby' + kid.i), alt: '' }), kid.name, el('small', {}, STAGES[kid.stage]))))] : [],
    yes: 'Hooray!', then: () => { sfx.win(); settle(); },
  });
}

// ---------- who comes along ----------

function bring(i) {
  store.buddy = i;
  save();
  world.setBabies(store.babies, store.buddy);
  makeLabels();
  refresh();
}
const needsBuddy = () => stillGrowing(store.babies).length > 0 && !(kidOf(store.buddy)?.stage < 2);
function chooseBuddy() {
  const first = store.buddy === null, little = stillGrowing(store.babies);
  talk({
    face: 'baby' + little[0].i, name: first ? 'Who comes along?' : 'Who comes along next?',
    text: first ? 'Pick one dragon to fly with you. When you finish games, that is the one that grows! You can switch any time.' : 'Pick the next dragon to fly with you and grow.',
    more: [el('div.brood.pickone', {}, little.map((kid) => el('button.kid', { type: 'button', onclick: () => { wake(); sfx.greet('baby' + kid.i, 'dragon', kid.stage); $('talk').close(); world.focus(null); document.body.classList.remove('watching'); bring(kid.i); } },
      el('img', { src: pic('baby' + kid.i), alt: '' }), kid.name, el('small', {}, `Loves ${GAMES.find((g) => g.id === favorite(kid.i)).title}`))))],
  });
}

// Whatever is still waiting to be told, one thing after another, and then back to the hollow.
function settle() {
  refresh();
  if (readyToGrow(store.babies).length) growUp();
  else if (!store.rideTold && store.babies.some((b) => b.stage === 2)) tellRiding();
  else if (needsBuddy()) chooseBuddy();
}

// ---------- riding ----------

// Off with the old dragon, on with the new. `null` is the one she started with.
function mountUp(i) {
  store.ride = i;
  save();
  world.setMount(store.coat, i);
  world.setBabies(store.babies, store.buddy);
  makeLabels();
  world.nudgePlayer();
  world.joy = 1.4;
  world.mount.breath = 1;
  if (i !== null) { sfx.rustle(); sfx.greet('baby' + i, 'dragon', 2); }
  refresh();
}

// Once, for somebody who already has a full-grown dragon.
function tellRiding() {
  const big = store.babies.find((b) => b.stage === 2);
  if (!big) return;
  store.rideTold = true;
  save();
  talk({ face: 'baby' + big.i, name: `${big.name} can carry you!`, text: 'You can fly around the hollow on any full-grown dragon. Visit one, or pick it in My dragons.', yes: `Fly on ${big.name}!`, no: 'Not now', then: () => { mountUp(big.i); settle(); }, other: settle });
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
    store.babies.push(newborn(i, name));
    store.warm = [];
    const alone = !(kidOf(store.buddy)?.stage < 2);
    if (alone) store.buddy = i;
    save();
    world.endHatch();
    world.setBabies(store.babies, store.buddy);
    world.setEgg(eggNow());
    makeLabels();
    refresh();
    world.nudgePlayer();
    const kid = world.people['baby' + i];
    world.focus(kid.group.position, 0.66);
    kid.hop = 1;
    talk({ face: 'baby' + i, name: `Welcome, ${name}!`, text: `${eggNow() < 0 ? `${name} was the very last egg. You hatched them all!` : `${name} has moved into the hollow, and Hazel has found a new egg.`} ${alone ? `${name} is coming along with you, and will grow as you finish games!` : `Should ${name} come along and grow now, or do you want to stay with ${kidOf(store.buddy).name}?`}`,
      yes: alone ? 'Hooray!' : `Bring ${name}`, no: alone ? null : `Stay with ${kidOf(store.buddy).name}`, then: () => { if (!alone) bring(i); settle(); }, other: settle });
  }));
}

function nameIt(i, was, then) {
  const box = el('input.answer', { id: 'name', value: was, maxLength: 12, autocomplete: 'off', spellcheck: false, 'aria-label': 'Name' });
  box.onfocus = () => box.select();
  const give = () => {
    const name = box.value.trim() || was, kept = store.babies.find((b) => b.i === i);
    if (kept) { kept.name = name; save(); if (world.people['baby' + i]) world.people['baby' + i].name = name; makeLabels(); refresh(); }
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
    el('p', {}, `${store.babies.length} of ${BABIES.length} hatched. Every egg needs three different games. The dragon that comes along with you grows. Tap one to say hello or bring it along.`),
    el('div.brood', {}, BABIES.map((_, i) => {
      const mine = store.babies.find((b) => b.i === i);
      return el(mine ? 'button.kid' : 'div.kid.egg', mine ? { type: 'button', onclick: () => { wake(); sfx.tap(); $('sheet').close(); sfx.greet('baby' + i, 'dragon', mine.stage); visitBaby(mine); } } : {}, el('img', { src: pic(mine ? 'baby' + i : 'egg' + i), alt: '' }), mine ? mine.name : i === eggNow() ? 'In the nest' : '?', mine && el('small', {}, STAGES[mine.stage]), store.ride === i && el('small', {}, 'Flying now'), store.buddy === i && mine?.stage < 2 && el('small.with', {}, 'With you'), mine && gamesToGo(mine) > 0 && el('small', {}, `${plural(gamesToGo(mine), 'game')} left`));
    })));
}

function openGames() {
  sheet('Games', el('div.shelf', {}, GAMES.map((g) => el('button.pick', { type: 'button', onclick: () => { wake(); sfx.tap(); $('sheet').close(); play(g); } },
    el('img', { src: pic(g.host), alt: '' }), el('span', {}, el('b', {}, g.title), store.progress[g.id] ? 'Carry on where you left off' : g.about, kidOf(store.buddy)?.stage < 2 && favorite(store.buddy) === g.id && el('em.loved', {}, `${kidOf(store.buddy).name}'s favorite: counts double!`))))));
}

function levelPicker(then) {
  return el('div.options.tall', {}, LEVELS.map((t, i) => option(t, store.level === i, () => { store.level = i; save(); sfx.good(); then(); })));
}
function openSettings() {
  const set = store.settings, sound = (on, birds) => () => { set.sound = on; set.ambience = birds; save(); soundChanged(); if (on) sfx.good(); openSettings(); };
  sheet('Settings',
    el('h3', {}, 'How tricky?'), levelPicker(openSettings), el('p.fine', {}, 'This changes the next puzzle you start. Dragon Chess starts easy and finds your level by itself.'),
    el('h3', {}, 'My dragon'),
    store.ride !== null && el('p.fine', {}, `You are flying on ${kidOf(store.ride).name}. Pick a color to switch back.`),
    el('div.coats', {}, Object.entries(COATS).map(([id, c]) => el(`button.coat${store.ride === null && store.coat === id ? '.on' : ''}`, { type: 'button', 'aria-pressed': store.ride === null && store.coat === id, onclick: () => { store.coat = id; sfx.tap(); mountUp(null); openSettings(); } }, el('img', { src: pic('coat-' + id), alt: '' }), c.name))),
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
  talk({ face: 'coat-' + store.coat, name: 'Welcome to Dragon Hollow!', text: 'The dragons here love puzzles. Play any three games to hatch the egg in the nest. Tap to fly, drag to look around, and pinch to zoom. Be warned: these puzzles are Legendary!', yes: 'Let\'s fly!', then: () => { store.met = true; save(); refresh(); if (canAdd()) homeScreen(); } });
}

async function start() {
  try {
    world = new Hollow($('world'), { flowers: store.flowers, coat: store.coat, ride: store.ride, buddy: store.buddy, babies: store.babies, next: eggNow() });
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
  else if (growingIsNews) tellGrowing();
  else if (readyToGrow(store.babies).length || needsBuddy() || (!store.rideTold && store.babies.some((b) => b.stage === 2))) settle(); // the page closed before these were told
  else try { navigator.storage?.persist?.().catch(() => {}); } catch { /* it was only a request */ }
  const busy = () => active || world.hatching || document.querySelector('dialog[open]') || document.body.classList.contains('watching') || $('panel').classList.contains('walking');
  keepUpToDate(() => !busy(), () => Promise.resolve());
}
start();
