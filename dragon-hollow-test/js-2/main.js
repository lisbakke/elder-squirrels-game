// Ties the hollow, the word games and the egg together.
import { Hollow } from './hollow.js';
import { COATS } from './dragon.js';
import { BABIES } from './roster.js';
import { RARITIES, LEVELLESS, PERFECT, VILLAGE, rarity, flames, feats, heat, flamesLeft, isReady, warm, offers, unhatched } from './eggs.js';
import { el, plural } from './util.js';
import { store, save, deal, growingIsNews } from './store.js';
import { RIVALS, ROUNDS, TRICKS, rivalOf, arrive, heartsOf, tricksOf, trickIn, rulesFor, canFight, begin as beginBattle, loves, strike, dayOf } from './battle.js';
import { STAGES, stageFor, gamesToGo, readyToGrow, newborn, favorite, worth, stillGrowing } from './growing.js';
import { powerOf, canHelp, describe, isRested, team, unleash } from './powers.js';
import { sfx, wake, setPlaying, soundChanged, nearSpring } from './sound.js';
import { keepUpToDate, versionLabel } from './update.js';
import { nextPart, heard, letters, finished, isName, canGuess } from './story.js';
import { OPENING, RHYME, PAGES, GREAT, NOTES, GUESSED, ENDING, NAME } from './data/tale.js';
import { canAdd, startsFresh, steps, oneTap, add } from './homescreen.js';
import { countPlays } from './plays.js';
import fireword from './fireword.js';
import trail from './trail.js';
import hoards from './hoards.js';
import fibber from './fibber.js';
import chess from './chess.js';
import books from './books.js';
import runes from './runes.js';
import sky from './sky.js';
import { PLACES, placeOf, isOpen, readyPlace, sealsLeft } from './places.js';

const $ = (id) => document.getElementById(id);
const GAMES = [fireword, trail, hoards, fibber, chess, books, runes, sky]; // one with a `place` is a secret until that place opens
const openGamesNow = () => GAMES.filter((g) => isOpen(g, store));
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

const plays = countPlays('dragon-hollow-test');
let world, active = null, chat = 0;
const pic = (id) => world.picture(id);
// Out in the hollow: the ones who live in the village, whoever is with her, and anybody about to grow. The rest are in the cave.
const isOut = (kid) => store.home.includes(kid.i) || kid.i === store.buddy || kid.i === store.ride || stageFor(kid.games) > kid.stage;
const placeDragons = () => { world.setBabies(store.home.map(kidOf).concat(store.babies.filter((b) => !store.home.includes(b.i) && isOut(b))), store.buddy, store.babies); makeLabels(); };
const placeEgg = () => world.setEgg(store.egg, store.egg === null ? 0 : heat(store.egg, store) / rarity(store.egg).need);
const gameOf = (id) => GAMES.find((g) => g.id === id);
const questLeft = (i) => feats(i, store).filter((f) => f.done < f.need);

function refresh() {
  const hour = new Date().getHours();
  $('hello').textContent = hour < 12 ? 'Good morning!' : hour < 17 ? 'Good afternoon!' : 'Good evening!';
  const pal = kidOf(store.buddy);
  $('date').textContent = pal && pal.stage < 2 ? `${pal.name} is with you` : store.babies.length ? `${plural(store.babies.length, 'dragon')} hatched` : 'An egg is waiting';
  // A game she has never finished comes first, then they all take turns.
  // For a Legendary egg, the games its quest still needs take turns.
  const egg = store.egg, quest = egg === null ? [] : questLeft(egg).map((f) => gameOf(f.game)), open = quest.length ? quest : openGamesNow();
  const next = open.find((g) => !store.played[g.id]) ?? open[store.flowers % open.length], pick = egg === null && unhatched(store).length > 0;
  $('warm').replaceChildren(...(egg === null ? [] : [bar(egg)]));
  $('status').textContent = pick ? 'The nest is empty. Which egg will you warm?' : egg === null ? 'Every egg has hatched! Play anything you like.' : eggLine(egg);
  world.labels.rival?.classList.toggle('boss', store.battle.on || canFight(store.battle, dayOf(new Date())));
  $('next').textContent = pick ? 'Choose an egg' : next.task;
  $('next').onclick = () => { wake(); sfx.tap(); if (pick) openEggs(); else go(next.host); };
  for (const [id, label] of Object.entries(world.labels)) label.classList.toggle('calling', !pick && id === next.host);
  placeEgg();
  world.lightPlaces(Object.fromEntries(PLACES.map((p) => [p.id, p.seals(store).map((s) => s.done)])));
}

const eggLine = (i) => {
  const left = flamesLeft(i, store), quest = questLeft(i).length;
  return `${rarity(i).name} egg: ${left ? `${plural(left, 'flame')} to go` : quest ? 'hot enough, now finish its quest' : 'ready to hatch'}`;
};
// How warm an egg is, as a bar.
function bar(i) {
  const { need } = rarity(i), has = Math.min(need, heat(i, store));
  return el('div.bar', { role: 'img', 'aria-label': `${has} of ${need} flames` }, el('i', { style: `width:${(has / need) * 100}%` }));
}
// Pictures are drawn one at a time, so a sheet full of dragons opens at once.
const waiting = [];
function face(id) {
  const img = el('img', { alt: '' });
  if (!waiting.length) setTimeout(drawNext);
  waiting.push([img, id]);
  return img;
}
function drawNext() {
  const at = performance.now();
  while (waiting.length && performance.now() - at < 12) { const [img, id] = waiting[0]; if (img.isConnected) img.src = pic(id); waiting.shift(); }
  if (waiting.length) setTimeout(drawNext);
}

function makeLabels() {
  $('labels').replaceChildren();
  world.labels = {};
  for (const [id, who] of Object.entries(world.people)) {
    const label = el(`div.label${who.baby === undefined ? '' : '.tiny'}${who.place && !store.opened.includes(id) ? '.locked' : ''}`, {}, who.name);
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
  $('talk').classList.remove('tale');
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
    if (id === 'cave') { sfx.rustle(); openCave(); return; }
    world.focusHost(id);
    who.hop = 1;
    if (who.place) { sfx.place(id); if (store.opened.includes(id)) meet(BY_HOST[id]); else knock(placeOf(id)); return; }
    sfx.greet(id, who.group.userData.kind, who.stage);
    if (id === 'rival') faceRival();
    else if (BY_HOST[id]) meet(BY_HOST[id]);
    else if (id === 'hazel') keeper();
    else if (id === 'walnut') joke();
    else visitBaby(kidOf(who.baby));
  });
}

function meet(game) {
  const saved = store.progress[game.id];
  talk({ face: game.host, name: game.keeper ?? world.people[game.host].name, text: saved ? 'You came back! We were in the middle of this one. Shall we carry on?' : game.intro, ...invite(game, !!saved), yes: saved ? 'Carry on' : 'Let\'s play!', no: 'Not now', other: refresh });
}

// ---------- powers ----------

// Which full-grown dragon helps in this game: a row of faces to pick from, for a talk().
function invite(game, saved) {
  const all = saved ? [] : team(store, game), rested = all.filter((b) => isRested(b.i, store));
  if (!all.length) return { then: () => play(game) };
  let who = [store.helper, store.ride].map((i) => rested.find((b) => b.i === i)).find(Boolean) ?? null;
  const says = el('p.power', { role: 'status' }), row = el('div.crew', { role: 'group', 'aria-label': 'Which big dragon helps?' });
  const draw = () => {
    for (const b of row.children) { b.classList.toggle('on', +b.dataset.i === who?.i); b.setAttribute('aria-pressed', +b.dataset.i === who?.i); }
    says.replaceChildren(...(who ? [el('b', {}, `${powerOf(who.i).name}: `), describe(who.i, game)] : [rested.length ? 'Pick a big dragon to help, or go without one.' : 'Your big dragons have used their powers. They rest until tomorrow.']));
  };
  const nap = (b) => !isRested(b.i, store);
  row.append(...[...rested.filter((b) => b === who), ...rested.filter((b) => b !== who), ...all.filter(nap)].map((b) => {
    const button = el(`button.mate.${rarity(b.i).id}`, { type: 'button', disabled: nap(b), onclick: () => { wake(); who = who === b ? null : b; if (who) sfx.greet('baby' + b.i, 'dragon', 2); draw(); } }, face('baby' + b.i), b.name, nap(b) && el('small', {}, 'Resting'));
    button.dataset.i = b.i;
    return button;
  }));
  draw();
  return { more: [row, says], then: () => { if (who) store.helper = who.i; play(game, who?.i ?? null); } };
}
// From anywhere but the host's own doorstep. With no big dragon to pick there is nothing to ask.
function begin(game) {
  if (store.progress[game.id] || !team(store, game).some((b) => isRested(b.i, store))) { play(game); return; }
  talk({ face: game.host, name: game.title, text: 'Which big dragon helps you?', ...invite(game), yes: 'Let\'s play!', no: 'Not now', other: refresh });
}

// The helper's face, next to Hint. It asks first, because a power is gone until tomorrow.
function powerButton(game, run) {
  const kid = kidOf(run.helper), button = el('button.small.helper', { type: 'button' });
  if (!kid || kid.stage < 2 || !canHelp(kid.i, game)) return null;
  const { name } = powerOf(kid.i);
  const draw = () => { const off = run.used || !isRested(kid.i, store); button.classList.toggle('spent', off); button.setAttribute('aria-label', `${kid.name}: ${name}${off ? ', resting until tomorrow' : ''}`); };
  button.append(el('img', { src: pic('baby' + kid.i), alt: '' }));
  button.onclick = () => {
    wake();
    sfx.tap();
    if (active.over()) return;
    if (run.used || !isRested(kid.i, store)) { active.say(`${kid.name} is resting until tomorrow.`); return; }
    talk({
      face: 'baby' + kid.i, name, text: describe(kid.i, game),
      more: [el('p.fine', {}, `${kid.name} can do this once a day. A game with a power in it gives flames, but it can't be perfect.`)],
      yes: 'Use the power!', no: 'Not yet', then: () => {
        const news = unleash(kid.i, game, active, store);
        if (!news) { active.say(`There is nothing for ${kid.name} to do right now. The power is still yours!`); return; }
        run.used = true;
        handOf(run.battle)[game.id] = run;
        save();
        draw();
        sfx.greet('baby' + kid.i, 'dragon', 2);
        sfx.flame();
        const show = el('div.unleash', { 'aria-hidden': 'true' }, el('img', { src: pic('baby' + kid.i), alt: '' }), el('b', {}, `${name}!`));
        $('puzzle').append(show);
        setTimeout(() => show.remove(), 1500);
        active.say(news, 7000);
      },
    });
  };
  draw();
  return button;
}

// Once, for somebody who already has a full-grown dragon.
function tellPowers() {
  const [first] = store.babies.filter((b) => b.stage === 2);
  store.powersTold = true;
  save();
  const { name, about } = powerOf(first.i);
  talk({
    face: 'baby' + first.i, name: 'Your big dragons have powers!',
    text: `The old magic is coming back! ${first.name} has the power of ${name}: it ${about}.`,
    more: [el('p.fine', {}, 'Pick one full-grown dragon to help you in each game. Every dragon can use its power once a day, so choose wisely! You can see all their powers in My dragons.')],
    yes: 'Wow!', then: () => { sfx.win(); settle(); },
  });
}

function keeper() {
  const egg = store.egg, any = unhatched(store).length > 0;
  talk({
    face: egg === null ? 'hazel' : `egg${egg}`, name: 'Hazel, keeper of the eggs',
    text: !any ? 'You hatched every egg in the hollow! I have never seen so many happy dragons.' : egg === null ? 'The nest is empty! Pick an egg, and your puzzles will keep it warm.' : `A dragon egg warms up when somebody thinks hard nearby. The better you solve a puzzle, the more flames it gives. ${eggLine(egg)}.`,
    yes: any ? 'See the eggs' : 'See my dragons', no: 'Back to the hollow', then: any ? openEggs : openDragons,
  });
}
function joke() {
  talk({ face: 'walnut', name: 'Walnut', text: JOKES[chat++ % JOKES.length], yes: 'Tell me another!', no: 'Ha! Bye, Walnut', then: () => { world.focusHost('walnut'); joke(); } });
}
const kidOf = (i) => store.babies.find((b) => b.i === i);
const growth = (kid) => (gamesToGo(kid) > 0 ? `${STAGES[kid.stage]}. Needs ${plural(gamesToGo(kid), 'more game')} to grow, and loves ${gameOf(favorite(kid.i)).title}, which counts double.` : 'Full grown.');
function visitBaby(kid) {
  const little = kid.stage < 2, mine = store.buddy === kid.i, flying = store.ride === kid.i, grown = kid.stage === 2, lines = PURRS[kid.stage];
  const pat = () => { const who = world.people['baby' + kid.i]; if (who) who.hop = 1; sfx.pat(); };
  talk({
    face: 'baby' + kid.i, name: kid.name, text: mine && little ? `${kid.name} is coming along with you!` : flying ? `${kid.name} loves flying with you!` : `${kid.name} ${lines[(kid.i + chat++) % lines.length]}`,
    more: [el('p.fine', {}, `${rarity(kid.i).name} dragon. ${growth(kid)}`), grown && powerCard(kid), el('div.pair.even', {},
      quick('Change the name', () => nameIt(kid.i, kid.name, () => {})),
      store.home.includes(kid.i) ? !flying && !(mine && little) && quick('Move to the cave', () => { store.home = store.home.filter((i) => i !== kid.i); moved(); }) : quick('Live in the village', () => moveIn(kid)))],
    yes: flying ? 'Keep flying' : grown ? `Fly on ${kid.name}!` : mine ? 'Pat, pat!' : 'Come along with me!', then: flying ? null : grown ? () => mountUp(kid.i) : mine ? pat : () => { bring(kid.i); sfx.pat(); },
    also: flying ? [finished(store) ? 'Back to Wonder' : `Back to my ${COATS[store.coat].name} dragon`, () => mountUp(null)] : grown || (little && !mine) ? ['Pat, pat!', pat] : null,
    no: `Bye, ${kid.name}!`, other: refresh,
  });
}
function powerCard(kid) {
  const { name, about } = powerOf(kid.i);
  return el('p.power', {}, el('b', {}, `${name}: `), `${about}. Helps in ${openGamesNow().filter((g) => canHelp(kid.i, g)).map((g) => g.title).join(', ')}. `, el('b', {}, isRested(kid.i, store) ? 'Ready!' : 'Resting until tomorrow.'));
}
const quick = (label, then) => el('button.small', { type: 'button', onclick: () => { wake(); sfx.tap(); $('talk').close(); world.focus(null); document.body.classList.remove('watching'); then(); } }, label);

// ---------- the locked places ----------

const seals = (place) => el(`ul.seals${place.named ? '.named' : ''}`, {}, place.seals(store).map((s) => el(`li${s.done ? '.did' : ''}`, {}, s.name)));
function knock(place) {
  talk({ face: 'mark', name: place.name, text: place.locked, more: [el('h3', {}, place.deed), seals(place), place.perfect && el('details.fine', {}, el('summary', {}, 'What makes a game perfect?'), el('ul.perfect', {}, GAMES.filter((g) => !g.place).map((g) => el('li', {}, PERFECT[g.id]))))].filter(Boolean), yes: 'I will be back!', then: refresh });
}
// It opens while she watches. If the page closes first, it happens next time.
function openUp(place) {
  document.body.classList.add('watching');
  world.openPlace(place.id, () => {
    store.opened.push(place.id);
    save();
    makeLabels();
    refresh();
    const game = BY_HOST[place.id];
    world.focusPlace(place.id);
    talk({ face: place.id, name: `The ${place.name.toLowerCase()} is open!`, text: place.opened, yes: `Play ${game.title}`, no: 'Later', then: () => begin(game), other: settle });
  });
  world.focusPlace(place.id);
  sfx.opens();
}
// Each is pointed out once, one at a time.
function tellPlaces() {
  const place = PLACES[store.placesTold++], another = store.opened.length || store.placesTold > 1;
  save();
  if (store.opened.includes(place.id)) { settle(); return; }
  world.focusPlace(place.id, true);
  talk({ face: 'mark', name: another ? 'Another locked place!' : 'What is that?', text: place.spotted, yes: 'I will find out!', then: settle });
}

// ---------- the village and the cave ----------

function moved() { save(); placeDragons(); world.nudgePlayer(); refresh(); }
function moveIn(kid) {
  if (store.home.length < VILLAGE) { store.home.push(kid.i); moved(); sfx.greet('baby' + kid.i, 'dragon', kid.stage); return; }
  sheet('The village is full', el('p', {}, `Who goes to the cave, so that ${kid.name} can move in?`),
    el('div.brood', {}, store.home.map((i, at) => kidCard(kidOf(i), () => { $('sheet').close(); store.home[at] = kid.i; moved(); sfx.greet('baby' + kid.i, 'dragon', kid.stage); }))));
}
const kidCard = (kid, onclick) => el(`button.kid.${rarity(kid.i).id}`, { type: 'button', onclick: () => { wake(); sfx.tap(); onclick(); } },
  face('baby' + kid.i), kid.name, el('small', {}, kid.stage < 2 ? STAGES[kid.stage] : powerOf(kid.i).name), kid.stage === 2 && !isRested(kid.i, store) && el('small', {}, 'Resting'), store.ride === kid.i && el('small.with', {}, 'Flying now'), store.buddy === kid.i && kid.stage < 2 && el('small.with', {}, 'With you'), gamesToGo(kid) > 0 && el('small', {}, `${plural(gamesToGo(kid), 'game')} left`));
const brood = (kids) => el('div.brood', {}, kids.map((kid) => kidCard(kid, () => { $('sheet').close(); sfx.greet('baby' + kid.i, 'dragon', kid.stage); visitBaby(kid); })));
const inCave = () => store.babies.filter((b) => !store.home.includes(b.i));

// ---------- playing ----------

const handOf = (battle) => (battle ? store.battle.runs : store.progress);
// `battle` is a round against a rival: its game is kept apart from the one she may have in hand for the host.
function play(game, helper = null, battle = false) {
  const hand = handOf(battle);
  let run = hand[game.id];
  if (!run) { const next = deal(game, store.level); run = { level: store.level, state: game.create(next.key, store.level, next), helper, battle }; }
  let over = false, next = null, timer;
  const rival = store.battle.rival;
  const body = el('div.body'), goal = el('p.goal'), note = el('p.note', { role: 'status' }), progress = el('span.progress');
  const ctx = {
    body, sfx, pic, me: pic(store.ride === null ? 'coat-' + store.coat : 'baby' + store.ride), state: run.state, level: run.level,
    // Catching a fibber: one more flower in the hollow, and a tally to be proud of.
    chess: store.chess,
    rules: battle ? rulesFor(store.battle, game.id) : {},
    battle: battle ? { rival: store.battle.rival, champion: store.battle.champion } : undefined,
    caught: () => { store.flowers++; store.caught++; return store.caught; },
    save: () => { if (!over) { hand[game.id] = run; save(); } },
    goal: (t) => { goal.textContent = t; },
    progress: (t) => { progress.textContent = t; },
    say: (t, ms = 4000) => {
      if (!t) return;
      note.textContent = t;
      note.classList.add('show');
      clearTimeout(timer);
      timer = setTimeout(() => note.classList.remove('show'), ms);
    },
    // Reaching the end warms the egg, win or not, and a perfect game warms it most (see eggs.js).
    // `poor` is for a game that always gets to the end. With `stay`, the board is hers to look at until she taps.
    done: (text, won = true, stay = null, perfect = false, poor = false) => {
      if (over) return;
      over = true;
      plays.finish(game.id);
      delete hand[game.id];
      store.played[game.id] = [...new Set([...(store.played[game.id] ?? []), run.state.key])];
      const how = perfect && !run.used ? 'perfect' : won && !poor ? 'good' : 'tried', news = warm(store, game.id, how, game.id === 'chess' ? LEVELLESS : run.level, BABIES, game.worth);
      if (perfect && !run.used) store.perfects[game.id] = (store.perfects[game.id] ?? 0) + 1;
      store.flowers++;
      if (store.story.told.length) store.story.games++;
      const pal = kidOf(store.buddy);
      if (pal && pal.stage < 2) pal.games += worth(pal, game.id); // however it went
      const blow = battle ? strike(store.battle, game.id, how, dayOf(new Date())) : null; // decided now, so closing the page changes nothing
      save();
      if (won) sfx.win(); else sfx.sigh();
      const end = () => (battle ? land(rival, blow, how, text) : finish(game, text, won, news, run.used && kidOf(run.helper)));
      if (stay) { next = end; stay.replaceChildren(el('button.big', { type: 'button', onclick: () => { wake(); sfx.tap(); end(); } }, 'Continue')); } else setTimeout(end, won ? 1500 : 2600);
    },
  };
  $('puzzle').onpointerdown = () => note.classList.remove('show');
  $('puzzle').replaceChildren(
    el('header', {}, el('button.small', { type: 'button', onclick: () => { if (!over) leave(); else next?.(); } }, 'Village'), el('div.what', {}, el('h1', {}, game.title), progress), powerButton(game, run), el('button.small.hint', { type: 'button', onclick: () => { wake(); if (!over) active?.hint(); } }, 'Hint')),
    el('div.asks', {}, goal), note, body,
  );
  document.body.classList.add('playing');
  world.paused = true;
  setPlaying(true);
  plays.open(game.id);
  active = {};
  active = { ...game.mount(ctx), done: ctx.done, say: ctx.say, over: () => over };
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

function finish(game, text, won, news, helped) {
  if (!active) return;
  leave();
  world.setFlowers(store.flowers);
  world.nudgePlayer();
  const ready = isReady(store.egg, store);
  world.focusHost(game.host);
  world.people[game.host].hop = 1;
  const growing = readyToGrow(store.babies).length, pal = kidOf(store.buddy);
  const place = readyPlace(store);
  const cheer = !pal || pal.stage > 1 ? '' : growing ? ` And ${pal.name} feels strange...` : ` ${worth(pal, game.id) > 1 ? `${pal.name} loves this game, so it counted double!` : `${pal.name} is growing!`} ${plural(gamesToGo(pal), 'more game')} to go.`;
  const heads = won ? ['Roarsome!', 'Blazing brilliant!', 'You did it!', 'Dragon-tastic!'] : ['Good try!', 'So close!'];
  talk({
    face: game.host, name: heads[store.flowers % heads.length],
    text: `${text}${ready ? '' : cheer}`,
    more: news ? [el('div.warmer', {}, el('b', {}, `${news.how === 'perfect' ? 'Perfect! ' : ''}+${plural(news.got, 'flame')}`), helped && el('span', {}, `${helped.name} helped, and is resting now.`), bar(store.egg), el('span', {}, `${eggLine(store.egg)}.${news.feat ? ' That counts for the quest!' : ''}`))] : [],
    yes: ready ? 'What is that noise?' : growing ? 'Look, somebody is wiggling!' : place ? 'Something is rumbling!' : 'Play another', no: ready || growing || place ? null : 'Back to the hollow',
    then: () => (ready ? hatch() : growing ? growUp() : place ? settle() : storyThen(() => begin(game))), other: () => storyThen(refresh),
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
    placeDragons();
    refresh();
    world.nudgePlayer();
    const now = world.people['baby' + kid.i];
    if (now) { world.focus(now.group.position, stage === 2 ? 1 : 0.66); now.hop = 1; }
    talk({
      face: 'baby' + kid.i, name: stage === 2 ? `${kid.name} is full grown!` : `${kid.name} grew!`,
      text: stage === 2 ? `Behold! ${kid.name} is one of the great dragons of the hollow now, and big enough to carry you. It has a power, too: ${powerOf(kid.i).name}! Shall we fly?` : `${kid.name} is a youngster now. ${plural(gamesToGo(kid), 'more game')}, and ${kid.name} will be full grown!`,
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
  if (grew.length) { placeDragons(); world.nudgePlayer(); }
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
  placeDragons();
  refresh();
}
const needsBuddy = () => stillGrowing(store.babies).length > 0 && !(kidOf(store.buddy)?.stage < 2);
function chooseBuddy() {
  const first = store.buddy === null, little = stillGrowing(store.babies);
  talk({
    face: 'baby' + little[0].i, name: first ? 'Who comes along?' : 'Who comes along next?',
    text: first ? 'Pick one dragon to fly with you. When you finish games, that is the one that grows! You can switch any time.' : 'Pick the next dragon to fly with you and grow.',
    more: [el('div.brood.pickone', {}, little.map((kid) => el('button.kid', { type: 'button', onclick: () => { wake(); sfx.greet('baby' + kid.i, 'dragon', kid.stage); $('talk').close(); world.focus(null); document.body.classList.remove('watching'); bring(kid.i); settle(); } },
      face('baby' + kid.i), kid.name, el('small', {}, `Loves ${gameOf(favorite(kid.i)).title}`))))],
  });
}

// Whatever is still waiting to be told, one thing after another, and then back to the hollow.
function settle() {
  refresh();
  if (readyToGrow(store.babies).length) growUp();
  else if (nextPart(store, true)) storyThen(settle, true);
  else if (!store.rideTold && store.babies.some((b) => b.stage === 2)) tellRiding();
  else if (!store.powersTold && store.babies.some((b) => b.stage === 2)) tellPowers();
  else if (!store.eggsTold) tellEggs();
  else if (readyPlace(store)) openUp(readyPlace(store));
  else if (needsBuddy()) chooseBuddy();
  else if (needsEgg()) openEggs();
  else if (store.placesTold < PLACES.length) tellPlaces();
  else if (!store.battle.told) landing();
}
const needsEgg = () => store.egg === null && unhatched(store).length > 0;

// ---------- riding ----------

// Off with the old dragon, on with the new. `null` is the one she started with.
function mountUp(i) {
  store.ride = i;
  save();
  world.setMount(store.coat, i);
  placeDragons();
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
  const i = store.egg;
  document.body.classList.add('watching');
  world.focus(world.nestPoint, 0.62);
  sfx.crack();
  setTimeout(() => sfx.crack(), 1100);
  setTimeout(() => sfx.hatch(), 2200);
  world.hatch(i, () => nameIt(i, BABIES[i].name, (name) => {
    store.babies.push(newborn(i, name));
    store.egg = null;
    delete store.heat[i];
    delete store.quests[i];
    const room = store.home.length < VILLAGE;
    if (room) store.home.push(i);
    const alone = !(kidOf(store.buddy)?.stage < 2);
    if (alone) store.buddy = i;
    save();
    world.endHatch();
    placeDragons();
    refresh();
    world.nudgePlayer();
    const kid = world.people['baby' + i];
    if (kid) { world.focus(kid.group.position, 0.66); kid.hop = 1; }
    talk({ face: 'baby' + i, name: `Welcome, ${name}!`, text: `${unhatched(store).length ? '' : 'That was the very last egg. You hatched them all! '}${room ? `${name} has moved into the village.` : `The village is full, so ${name} has a cozy bed in the dragon cave.`} ${alone ? `${name} is coming along with you, and will grow as you finish games!` : `Should ${name} come along and grow now, or do you want to stay with ${kidOf(store.buddy).name}?`}`,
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

// ---------- boss battles ----------

const champions = () => store.babies.filter((b) => b.stage === 2);
const hearts = (left, all) => el('div.hearts', { role: 'img', 'aria-label': `${left} of ${all} hearts left` }, Array.from({ length: all }, (_, i) => el(`i${i < left ? '.full' : ''}`)));
const battleSay = (list) => list[chat++ % list.length];
const nextDay = (day) => new Date(`${day}T12:00`).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

// Is it time for the next rival? They only come once she has a full-grown dragon to stand beside her.
function lookForRival() {
  const b = store.battle, was = b.rival, came = arrive(b, dayOf(new Date()), champions().length > 0);
  if (came) save();
  if (came || (was && !world.people.rival)) { world.setRival(b.told ? b.rival : null, b.rival && rivalOf(b.rival).name); makeLabels(); }
}
// It drops out of the sky and introduces itself.
function landing() {
  const b = store.battle, foe = rivalOf(b.rival);
  b.told = true;
  save();
  document.body.classList.add('watching');
  sfx.rustle();
  setTimeout(() => sfx.stomp(), 950);
  world.setRival(foe.id, foe.name, { landing: true, then: () => {
    makeLabels();
    world.nudgePlayer();
    sfx.greet(foe.id, 'dragon', 2);
    refresh();
    world.focusHost('rival');
    talk({ face: 'rival-' + foe.id, name: `${foe.name}, ${foe.title}!`, text: foe.lands, more: [el('p.fine', {}, `A rival has come to the hollow, and stays until ${nextDay(b.until)}.`)], yes: 'I will battle you!', no: 'Not now', then: () => go('rival'), other: settle });
  } });
  world.watch(world.rivalPoint);
}

function faceRival() {
  const b = store.battle, foe = rivalOf(b.rival);
  if (b.on) { arena(foe.waits); return; }
  if (!canFight(b, dayOf(new Date()))) {
    talk({ face: 'rival-' + foe.id, name: foe.name, text: foe.wins, more: [el('p.fine', {}, `You wore ${foe.name} out a little. Next time it starts with ${heartsOf(b)} hearts.`)], no: 'I will be back!', other: refresh });
    return;
  }
  const all = heartsOf(b);
  talk({
    face: 'rival-' + foe.id, name: `${foe.name}, ${foe.title}`, text: foe.waits,
    more: [hearts(all, all), el('ul.rules', {}, el('li', {}, 'Five rounds, one of each game. You choose the order.'), el('li', {}, el('b', {}, 'A perfect round hits for 2 hearts.'), ' A solved one, or one with a hint or a power, hits for 1.')),
      el('p.cheats', {}, el('b', {}, `${foe.name} cheats: `), tricksOf(b).map((t) => `${gameOf(TRICKS[t].game).title}: ${TRICKS[t].text.toLowerCase()}`).join('. ') + '.')],
    yes: 'Choose my champion', no: 'Not now', then: chooseChampion, other: refresh,
  });
}
function chooseChampion() {
  talk({
    face: 'rival-' + store.battle.rival, name: 'Who fights with you?', text: 'Your champion hits for 1 extra heart in its favorite game.',
    more: [el('div.brood.pickone', {}, champions().map((kid) => el(`button.kid.${rarity(kid.i).id}`, { type: 'button', onclick: () => { wake(); $('talk').close(); world.focus(null); document.body.classList.remove('watching'); startBattle(kid.i); } },
      face('baby' + kid.i), kid.name, el('small', {}, `Loves ${gameOf(favorite(kid.i)).title}`))))],
    no: 'Not now', other: refresh,
  });
}
function startBattle(i) {
  beginBattle(store.battle, i);
  if (store.ride !== i) mountUp(i); else save();
  plays.open('battle'); plays.leave();
  sfx.greet(store.battle.rival, 'dragon', 2);
  arena(`${kidOf(i).name} roars, and the battle begins!`);
}

// Between rounds: how many hearts are left, and which game comes next.
function arena(text) {
  const b = store.battle, foe = rivalOf(b.rival), pal = kidOf(b.champion);
  world.focusHost('rival');
  talk({
    face: 'rival-' + foe.id, name: `${foe.name}: ${plural(b.left, 'heart')} left`, text,
    more: [hearts(b.left, heartsOf(b)), el('div.rounds', {}, ROUNDS.map((id) => {
      const did = b.rounds[id], trick = trickIn(b, id), game = gameOf(id);
      if (did) return el('div.round.did', {}, el('b', {}, game.title), el('span', {}, did.hits ? `${did.how === 'perfect' ? 'Perfect! ' : ''}${plural(did.hits, 'heart')}` : 'Missed'));
      return el('button.round', { type: 'button', onclick: () => { wake(); sfx.tap(); $('talk').close(); world.focus(null); document.body.classList.remove('watching'); play(game, b.champion, true); } },
        el('b', {}, game.title), el('span', {}, trick && el('em', {}, TRICKS[trick].text), loves(b, id) && el('em.loved', {}, `${pal.name}'s favorite: 1 extra`), b.runs[id] && 'Carry on', !trick && !loves(b, id) && !b.runs[id] && 'No tricks'));
    }))],
    no: 'Back to the hollow', other: afterBattle,
  });
}
// The rounds warm the egg and grow her dragon too, and that news waits until the fighting stops.
const afterBattle = () => { if (isReady(store.egg, store)) hatch(); else settle(); };

// A round is over: her dragon breathes fire, or the rival does.
function land(id, { hits, end }, how, text) {
  if (!active) return;
  leave();
  world.setFlowers(store.flowers);
  const foe = rivalOf(id), who = world.people.rival, me = world.player.position;
  document.body.classList.add('watching');
  // She may have been away, so she comes back to stand in front of it.
  const [x, z] = world.beforeRival();
  me.set(x, 0, z);
  world.path = [];
  world.facing = who.group.position.clone();
  world.watch(world.rivalPoint);
  if (hits) { sfx.flame(); for (let i = 0; i < hits; i++) setTimeout(() => sfx.stomp(), 850 + i * 450); } else { sfx.greet(id, 'dragon', 2); setTimeout(() => sfx.flame(), 300); }
  world.strike(hits, () => {
    refresh();
    world.focusHost('rival');
    const said = `${text} ${hits ? `That hit for ${plural(hits, 'heart')}!` : 'No damage this time.'}`;
    if (end === 'won') beaten(foe, said);
    else if (end === 'lost') talk({ face: 'rival-' + id, name: `${foe.name} wins this time`, text: foe.wins, more: [el('p.fine', {}, `${said} ${foe.name} has ${plural(store.battle.left, 'heart')} left, and there are not enough rounds to finish the job. But you wore it out: tomorrow it starts with only ${heartsOf(store.battle)}.`)], yes: 'I will be back!', then: afterBattle });
    else arena(`${said} "${battleSay(how === 'perfect' ? foe.crit : hits ? foe.hit : foe.miss)}"`);
  });
}
function beaten(foe, said) {
  const n = store.battle.wins[foe.id];
  sfx.win();
  talk({
    face: 'rival-' + foe.id, name: `You beat ${foe.name}!`, text: n === 1 ? foe.beaten : foe.again, more: [el('p.fine', {}, said)], yes: 'Good battle!',
    then: () => {
      document.body.classList.add('watching');
      world.watch(world.rivalPoint);
      sfx.rustle();
      world.rivalLeaves(() => {
        makeLabels();
        world.setTrophies(store.battle.wins);
        world.nudgePlayer();
        world.focus(world.trophyPoint(foe.id), 0.66);
        sfx.gold();
        talk({ face: 'rival-' + foe.id, name: `You won the ${foe.prize}!`, text: `${n > 2 ? 'It has a band of gold now, the highest there is!' : n === 2 ? 'It has a silver band now. Win again for gold!' : 'It stands by the stone gate, for the whole hollow to see.'} The next rival lands on ${nextDay(store.battle.until)}.`, yes: 'Hooray!', then: afterBattle });
      });
    },
  });
}

// ---------- the story ----------

// Tells the next part if there is one, and then goes on with whatever was about to happen.
function storyThen(then, soon = false) {
  const part = nextPart(store, soon);
  if (!part) { then(); return; }
  const heardIt = () => { store.story.told.push(part.key); save(); then(); };
  const { key, i, n } = part;
  if (key === 'start') tell(OPENING.map((t) => ['hazel', 'Hazel', t]), 'Hazel, keeper of the eggs', heardIt);
  else if (key === 'end') ending(heardIt);
  else if (key.startsWith('hum')) tell([['egg' + i, 'It talks in its sleep', GREAT[i].hums[n]]], '', heardIt, 'Shh...');
  else if (key.startsWith('great')) tellGreat(i, heard(store).length, heardIt);
  else tellPage(PAGES[n], heardIt);
}

// One card after another: [who, name, words, something more to show].
function tell(cards, first, then, last = 'I will find out!') {
  const show = (n) => {
    const [who, name, text, more] = cards[n], end = n === cards.length - 1;
    const near = world.people[who === 'me' ? '' : who];
    if (near) world.focusHost(who); else if (who === 'me') world.focus(world.player.position, 0.66);
    talk({ face: who === 'me' ? 'coat-' + store.coat : who, name: (n === 0 && first) || name, text, more: more ? [more] : [], yes: end ? last : 'Go on', then: () => (end ? then() : show(n + 1)) });
    $('talk').classList.add('tale');
  };
  show(0);
}
const small = (title) => title[0].toLowerCase() + title.slice(1);
const nameOf = (i) => kidOf(i)?.name ?? GREAT[i].title;
const tile = (t) => el(`b.rune${t ? '' : '.none'}`, {}, t || '?');
function tellGreat(i, before, then) {
  const { title, text, letter } = GREAT[i];
  sfx.gold();
  tell([...text.map((t, n) => ['baby' + i, nameOf(i), t, n === text.length - 1 && el('div.runes', {}, tile(letter))]), ['hazel', 'Hazel', NOTES[before]]], `${nameOf(i)}, ${small(title)}`, then, 'Into the Story book!');
}
function tellPage(page, then) {
  const { who, title, text, fibs } = page, { name } = world.people[who];
  if (!fibs) { tell(text.map((t) => [who, name, t]), title, then, 'Into the Story book!'); return; }
  const ask = (say) => {
    world.focusHost(who);
    talk({ face: who, name: title, text: say, more: [el('div.shelf', {}, fibs.map(([claim, no]) => el('button.pick.claim', { type: 'button', onclick: () => {
      wake();
      $('talk').close();
      if (no) { sfx.soft(); ask(no); } else { sfx.good(); tell([[who, name, page.after2]], '', then, 'Into the Story book!'); }
    } }, claim)))] });
    $('talk').classList.add('tale');
  };
  ask(text[0]);
}

function ending(then) {
  let wrong = 0;
  const card = ([who, name, text]) => (typeof who === 'number' ? ['baby' + who, nameOf(who), text] : [who, name, text]);
  const spell = (say) => {
    const box = el('input.answer', { id: 'word', maxLength: 12, autocomplete: 'off', autocapitalize: 'characters', spellcheck: false, 'aria-label': 'The name' });
    box.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); $('talk').querySelector('.answers .big').click(); } };
    world.focusHost('hazel');
    talk({ face: 'hazel', name: 'The seventh name', text: say, more: [el('div.runes', {}, letters(store).map(tile)), box], yes: 'That is her name!', then: () => {
      if (!isName(box.value)) { sfx.soft(); spell(ENDING.wrong[Math.min(wrong++, ENDING.wrong.length - 1)]); return; }
      sfx.gold();
      tell(ENDING.named.map(card), '', () => guess(ENDING.who), 'I think I know');
    } });
    $('talk').classList.add('tale');
  };
  const guess = (say) => {
    talk({ face: 'hazel', name: 'Who is she?', text: say, more: [el('div.brood.pickone.who', {}, [...Object.keys(ENDING.notHer), 'me'].map((who) => el('button.kid', { type: 'button', onclick: () => {
      wake();
      $('talk').close();
      if (who !== 'me') { sfx.soft(); guess(ENDING.notHer[who]); return; }
      sfx.win();
      mountUp(null);
      tell(ENDING.found.map(card), '', () => {
        store.coat = 'wonder';
        mountUp(null);
        sfx.win();
        tell([['me', 'Wonder', ENDING.last]], '', then, 'Yes!');
      });
    } }, face(who === 'me' ? 'coat-' + store.coat : who), who === 'me' ? 'My own dragon' : world.people[who].name)))] });
    $('talk').classList.add('tale');
  };
  spell(store.story.guessed ? ENDING.known : ENDING.letters);
}

// The Story book: everything she has found out so far, to read again.
function openStory() {
  const { told } = store.story, all = Object.keys(GREAT).map(Number), awake = heard(store), got = letters(store), pages = PAGES.filter((_, n) => told.includes('page' + n));
  if (!told.includes('start')) { sheet('The Story book', el('p', {}, store.flowers ? 'Hazel has something to tell you. Come back to the hollow and listen.' : 'It is still empty. Finish a game first, and then Hazel has something to tell you.')); return; }
  const entry = (who, title, ...text) => el('details.entry', {}, el('summary', {}, face(who), title), text.flat().map((t) => (typeof t === 'string' ? el('p', {}, t) : t)));
  const note = el('p.fine', { role: 'status' }), box = el('input.answer', { id: 'guess', maxLength: 12, autocomplete: 'off', spellcheck: false, 'aria-label': 'What is the name?' });
  const tryIt = () => {
    if (!box.value.trim()) return;
    if (!isName(box.value)) { sfx.soft(); note.textContent = 'Hmm. Nothing stirs. That is not it, or not yet.'; return; }
    store.story.guessed = true;
    save();
    sfx.gold();
    $('sheet').close();
    tell([['hazel', 'Hazel', GUESSED]], '', refresh, 'I will wake them all!');
  };
  box.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); tryIt(); } };
  const solved = store.story.guessed || finished(store);
  sheet('The Story book',
    el('p.rhyme', {}, RHYME),
    got.length && [el('h3', {}, solved ? 'Her name' : 'The letters'), el('div.runes', {}, solved ? [...NAME].map(tile) : all.map((_, n) => tile(got[n])))],
    canGuess(store) && el('div.guess', {}, el('p', {}, 'Can you see a name in them already?'), box, el('button.small', { type: 'button', onclick: () => { wake(); tryIt(); } }, 'Is it this?'), note),
    el('h3', {}, 'The great dragons'),
    awake.map((i) => entry('baby' + i, `${nameOf(i)}, ${small(GREAT[i].title)}`, GREAT[i].text, el('div.runes', {}, tile(GREAT[i].letter)))),
    awake.length < all.length && el('p.fine', {}, `Still asleep: ${all.filter((i) => !awake.includes(i)).map((i) => small(GREAT[i].title)).join(', ')}. Each one hatches from a Legendary egg.`),
    el('h3', {}, 'What people have kept'),
    entry('hazel', 'Hazel\'s tale', OPENING),
    pages.map((p) => entry(p.who, p.title, p.fibs ? [p.fibs.map(([t]) => t).join('\n'), p.after2] : p.text)),
    pages.length < PAGES.length && !finished(store) && el('p.fine', {}, 'Somebody in the hollow has kept something else. Keep playing, and they will remember.'),
    finished(store) && entry('coat-' + store.coat, 'Wonder', ENDING.named.concat(ENDING.found).map(([, , t]) => t)));
}

// ---------- sheets ----------

function sheet(title, ...content) {
  $('sheet').replaceChildren(el('header', {}, el('h2', {}, title), el('button.small', { type: 'button', onclick: () => $('sheet').close() }, 'Close')), ...content.flat().filter(Boolean));
  if (!$('sheet').open) $('sheet').showModal();
}
const option = (label, on, pick) => el(`button.option${on ? '.on' : ''}`, { type: 'button', 'aria-pressed': on, onclick: pick }, label);

// Which egg to warm. Each keeps its warmth when she tries another.
function openEggs() {
  const egg = store.egg;
  const card = (i) => {
    const legend = BABIES[i].rarity === 3;
    return el(`button.kid.${rarity(i).id}${i === egg ? '.nesting' : ''}${legend ? '.legend' : ''}`, { type: 'button', 'aria-pressed': i === egg, onclick: () => { wake(); sfx.spark(); store.egg = i; save(); refresh(); if (legend) openEggs(); else $('sheet').close(); } },
      legend ? el('span.shadow', {}, face('grown' + i)) : face('egg' + i), i === egg ? 'In the nest' : heat(i, store) ? 'Keep going' : 'Pick this', bar(i), el('small', {}, `${plural(flamesLeft(i, store), 'flame')} left`),
      legend && el('ul.quest', {}, feats(i, store).map((f) => el(`li${f.done >= f.need ? '.did' : ''}`, {}, `${PERFECT[f.game]}: ${f.done} of ${f.need}`))));
  };
  sheet('Dragon eggs',
    el('p', {}, unhatched(store).length ? 'Pick one egg to warm. You can switch, and every egg keeps its flames.' : 'You have hatched every egg there is!'),
    offers(store).map((r) => [el('h3', {}, r.name, el('small', {}, ` ${r.left} left to hatch`)), r.id === 'legendary' && el('p.fine', {}, 'Flames alone will not do. Each has a quest, and only games at the Legendary level count for it.'), el('div.brood', {}, r.eggs.map(card))]).flat(),
    el('h3', {}, 'How to get flames'),
    el('p', {}, `At your level (${LEVELS[store.level]}), a perfect game gives ${plural(flames('perfect', store.level), 'flame')}, a solved one ${flames('good', store.level)}, and a good try ${flames('tried', store.level)}. Harder levels give more.`),
    el('ul.perfect', {}, el('li', {}, el('b', {}, 'A perfect game:')), openGamesNow().map((g) => el('li', {}, PERFECT[g.id]))));
}

// Once, for somebody who was here before there were rare eggs and a cave.
function tellEggs() {
  store.eggsTold = true;
  save();
  const cave = () => (inCave().length ? talk({ face: 'baby' + inCave().at(-1).i, name: 'A dragon cave!', text: `Your dragons have a cave of their own now. Eight live in the village, and the others rest in the cave. You choose who lives where!`, yes: 'Hooray!', then: settle }) : settle());
  if (!unhatched(store).length) { cave(); return; }
  talk({ face: 'egg' + (unhatched(store).filter((i) => BABIES[i].rarity).at(-1) ?? unhatched(store)[0]), name: 'Hazel found rare eggs!', text: `The rarer the egg, the more flames it needs. Puzzles give flames, and the better you solve them, the more you get.${store.egg === null ? ' You pick which egg to warm!' : ' The one in the nest is nearly there!'}`, yes: 'Ooh!', then: cave });
}

function openCave() {
  sheet('The dragon cave', el('p', {}, inCave().length ? 'Shh, some of them are napping. Tap one to say hello, bring it along or let it move to the village.' : `Nobody is in the cave right now. When more than ${VILLAGE} dragons live in the village, the others rest here.`), inCave().length && el('div.cavern', {}, brood(inCave())));
}

function openDragons() {
  sheet('My dragons',
    el('p', {}, `${store.babies.length} of ${BABIES.length} hatched. Tap one to say hello, fly on it, or bring it along to grow.`),
    el('p.fine', {}, RARITIES.map((r, k) => [r.name, store.babies.filter((b) => BABIES[b.i].rarity === k).length]).filter(([, n]) => n).map(([name, n]) => `${n} ${name}`).join(', ')),
    el('h3', {}, 'In the village', el('small', {}, ` ${store.home.length} of ${VILLAGE}`)), store.home.length ? brood(store.home.map(kidOf)) : el('p', {}, 'Nobody lives here yet.'),
    inCave().length && [el('h3', {}, 'In the dragon cave'), el('div.cavern', {}, brood(inCave()))]);
}

function openGames() {
  const b = store.battle, foe = b.rival && rivalOf(b.rival), when = foe && (b.on ? 'The battle is on!' : canFight(b, dayOf(new Date())) ? 'A boss battle: five rounds, five games' : 'Resting. Come back tomorrow');
  sheet('Games', foe && el('button.pick.boss', { type: 'button', onclick: () => { wake(); sfx.tap(); $('sheet').close(); go('rival'); } }, el('img', { src: pic('rival-' + foe.id), alt: '' }), el('span', {}, el('b', {}, `${foe.name}, ${foe.title}`), when)), el('div.shelf', {}, openGamesNow().map((g) => el('button.pick', { type: 'button', onclick: () => { wake(); sfx.tap(); $('sheet').close(); begin(g); } },
    el('img', { src: pic(g.host), alt: '' }), el('span', {}, el('b', {}, g.title), store.progress[g.id] ? 'Carry on where you left off' : g.about, kidOf(store.buddy)?.stage < 2 && favorite(store.buddy) === g.id && el('em.loved', {}, `${kidOf(store.buddy).name}'s favorite: counts double!`)))),
    PLACES.filter((p) => !store.opened.includes(p.id)).map((p) => el('button.pick.secret', { type: 'button', onclick: () => { wake(); sfx.tap(); $('sheet').close(); go(p.id); } }, el('img', { src: pic('mark'), alt: '' }), el('span', {}, el('b', {}, 'A secret game'), `Locked in the ${p.name.toLowerCase()}. ${plural(sealsLeft(p, store), 'deed')} to go.`)))));
}

function levelPicker(then) {
  return el('div.options.tall', {}, LEVELS.map((t, i) => option(t, store.level === i, () => { store.level = i; save(); sfx.good(); then(); })));
}
function openSettings() {
  const set = store.settings, sound = (on, birds) => () => { set.sound = on; set.ambience = birds; save(); soundChanged(); if (on) sfx.good(); openSettings(); };
  sheet('Settings',
    el('h3', {}, 'How tricky?'), levelPicker(openSettings), el('p.fine', {}, 'This changes the next puzzle you start. Dragon Chess starts easy and finds your level by itself.'),
    el('h3', {}, finished(store) ? 'Wonder' : 'My dragon'),
    store.ride !== null && el('p.fine', {}, `You are flying on ${kidOf(store.ride).name}. Pick a color to switch back.`),
    el('div.coats', {}, Object.entries(COATS).filter(([, c]) => !c.secret || finished(store)).map(([id, c]) => el(`button.coat${store.ride === null && store.coat === id ? '.on' : ''}`, { type: 'button', 'aria-pressed': store.ride === null && store.coat === id, onclick: () => { store.coat = id; sfx.tap(); mountUp(null); openSettings(); } }, el('img', { src: pic('coat-' + id), alt: '' }), c.name))),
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
  talk({ face: 'coat-' + store.coat, name: 'Welcome to Dragon Hollow!', text: 'The dragons here love puzzles. Solve puzzles to warm the egg in the nest until it hatches. Tap to fly, drag to look around, and pinch to zoom. Be warned: these puzzles are Legendary!', yes: 'Let\'s fly!', then: () => { store.met = true; save(); refresh(); if (canAdd()) homeScreen(); } });
}

async function start() {
  try {
    world = new Hollow($('world'), { flowers: store.flowers, coat: store.coat, ride: store.ride });
    world.setPlaces(store.opened);
    placeDragons();
    placeEgg();
  } catch (error) {
    console.error(error);
    $('loading').replaceChildren(el('p', {}, 'The hollow could not be drawn here. Please try an up-to-date Safari or Chrome.'));
    return;
  }
  world.setTrophies(store.battle.wins);
  lookForRival();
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
  for (const [id, open] of [['eggs', openEggs], ['dragons', openDragons], ['games', openGames], ['story', openStory], ['settings', openSettings]]) $(id).onclick = () => { wake(); sfx.tap(); open(); };
  refresh();
  await document.fonts?.ready;
  $('loading').remove();
  if (isReady(store.egg, store)) hatch(); // the page closed just before an egg hatched
  else if (!store.met) welcome();
  else if (growingIsNews) tellGrowing();
  else if (readyToGrow(store.babies).length || !store.eggsTold || store.placesTold < PLACES.length || readyPlace(store) || needsEgg() || needsBuddy() || nextPart(store, true) || (!(store.rideTold && store.powersTold) && store.babies.some((b) => b.stage === 2)) || !store.battle.told) settle(); // the page closed before these were told
  else try { navigator.storage?.persist?.().catch(() => {}); } catch { /* it was only a request */ }
  const busy = () => active || world.hatching || world.opening || document.querySelector('dialog[open]') || document.body.classList.contains('watching') || $('panel').classList.contains('walking');
  keepUpToDate(() => !busy(), () => Promise.resolve());
}
start();

// ---------- only in the test version: added to the end of main.js by tools/build-dragons-test.sh ----------
import { KEY as TEST_KEY } from './seed.js';

const testSave = (change) => { Object.assign(store, change); save(); location.reload(); };
const testButton = (label, about, onclick) => el('button.pick', { type: 'button', onclick: () => { wake(); sfx.tap(); $('sheet').close(); onclick(); } }, el('span', {}, el('b', {}, label), about));
const testRivals = typeof RIVALS === 'undefined' ? [] : RIVALS;

// The story, one part at a time, without touching how much of it has been told.
const testStory = () => ['start', ...PAGES.map((_, n) => 'page' + n), ...store.babies.filter((b) => GREAT[b.i]).map((b) => 'great' + b.i)];
function testTell(n) {
  const all = testStory(), key = all[n], i = +key.slice(5);
  const then = () => (n + 1 < all.length ? talk({ face: 'hazel', name: 'Test version', text: `That was part ${n + 1} of ${all.length}.`, yes: 'Next part', no: 'Stop here', then: () => testTell(n + 1), other: refresh }) : refresh());
  if (key === 'start') tell(OPENING.map((t) => ['hazel', 'Hazel', t]), 'Hazel, keeper of the eggs', then);
  else if (key.startsWith('page')) tellPage(PAGES[+key.slice(4)], then);
  else tellGreat(i, all.slice(0, n).filter((k) => k.startsWith('great')).length, then);
}
function testRival(foe) {
  const b = store.battle;
  Object.assign(b, { came: RIVALS.indexOf(foe), on: false, until: null, rest: null, lost: 0 });
  arrive(b, dayOf(new Date()));
  testSave({});
}
function testPanel() {
  if (active) {
    const end = (won, perfect) => () => { if (!active.over()) active.done('The test button finished this one.', won, null, perfect); };
    sheet('Skip this puzzle', el('p', {}, 'End it now, as if it had gone like this:'), el('div.shelf', {},
      testButton('Perfect', 'Most flames. In a battle, 2 hearts. If a power was used, it counts as solved.', end(true, true)),
      testButton('Solved', 'In a battle, 1 heart.', end(true, false)),
      testButton('Not solved', 'In a battle, the rival wins the round.', end(false, false))));
    return;
  }
  const hatching = store.egg ?? unhatched(store)[0];
  sheet('Test version', el('p', {}, 'Everything is unlocked here, and this page keeps its own saves. Tap Test inside a puzzle to skip to the end of it.'),
    testRivals.length && [el('h3', {}, 'Boss battles'), el('div.shelf', {}, testRivals.map((foe) => testButton(`Send in ${foe.name}`, `${foe.title[0].toUpperCase() + foe.title.slice(1)}. Ready to fight right away, and trickier every time.`, () => testRival(foe))))],
    el('h3', {}, 'Dragons'), el('div.shelf', {},
      testButton('Wake up all the powers', 'So you can use them again today.', () => testSave({ powers: {} })),
      hatching !== undefined && testButton(`Hatch the ${rarity(hatching).name} egg`, 'Folio\'s egg also brings the last chapter and the ending of the story.', () => testSave({ egg: hatching, heat: { ...store.heat, [hatching]: rarity(hatching).need }, quests: { ...store.quests, [hatching]: Object.fromEntries(feats(hatching, store).map((f) => [f.game, f.need])) } }))),
    el('h3', {}, 'Locked places'), el('div.shelf', {}, testButton('Watch them open again', 'All three, one after another. Say "Later" to go on to the next.', () => testSave({ opened: [] }))),
    el('h3', {}, 'Story'), el('div.shelf', {}, testButton('Hear it from the start', 'Hazel\'s opening, the villagers\' pages, then the great dragons.', () => testTell(0))),
    el('details.fine', {}, el('summary', {}, 'Stuck on the name at the end of the story?'), el('p', {}, `It is ${NAME[0] + NAME.slice(1).toLowerCase()}.`)),
    el('h3', {}, 'Start over'), el('div.shelf', {}, testButton('Reset the test version', 'Puts everything here back to how it began.', () => { localStorage.removeItem(TEST_KEY); location.reload(); })));
}
document.body.append(el('button', { id: 'test', type: 'button', onclick: () => { wake(); if (active || !(world.hatching || world.opening || document.body.classList.contains('watching') || $('panel').classList.contains('walking'))) testPanel(); } }, 'Test'));
