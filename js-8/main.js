// Ties the village, the daily goal and the puzzles together.
import { World } from './world.js';
import { el, rng, dayNumber, clamp } from './util.js';
import { store, save, levelFor, recordResult, tooEasy, keepProgress } from './store.js';
import { GOAL, played, suggestion, count, nextTurn, progressKey, sageCalls } from './daily.js';
import { sfx, wake, setPlaying, soundChanged, nearSpring } from './sound.js';
import { keepUpToDate, versionLabel } from './update.js';
import { copied } from './keepsafe.js';
import { diary } from './diary.js';
import { countPlays } from './plays.js';
import acorns from './puzzles/acorns.js';
import pairs from './puzzles/pairs.js';
import crossword from './puzzles/crossword.js';
import secretword from './puzzles/secretword.js';
import blossom from './puzzles/blossom.js';
import sudoku from './puzzles/sudoku.js';
import cats from './puzzles/cats.js';
import heist from './trials/heist.js';
import cafe from './trials/cafe.js';
import gossip from './trials/gossip.js';
import map from './trials/map.js';
import blind from './trials/blind.js';
import names from './trials/names.js';
import remember from './trials/remember.js';

const $ = (id) => document.getElementById(id);
const SHELF = [crossword, sudoku, secretword, blossom, cats, acorns, pairs];
const TRIALS = [names, remember, heist, cafe, gossip, map, blind]; // the newer ones
const FACE = { hazel: 'Hazel', yuzu: 'Yuzu', walnut: 'Walnut', biscuit: 'Biscuit', maple: 'Maple', bramble: 'Bramble', mochi: 'Mochi', clover: 'Clover', dumpling: 'Dumpling', luna: 'Luna', truffle: 'Truffle', scout: 'Scout', sage: 'Sage' };
// Everybody in the village has something to play, at any time and in any order.
const GAMES = {};
for (const g of [...SHELF, ...TRIALS]) (GAMES[g.host] ??= []).push(g);
GAMES.gravy = GAMES.biscuit;
const BY_ID = Object.fromEntries([...SHELF, ...TRIALS].map((g) => [g.id, g]));
const CHATTER = {
  hazel: 'It is lovely to see you, dear. What shall we do?',
};

const plays = countPlays('elder-squirrels');
let world, art, active = null;
let calling = false, notNow = false, nextCall = 0, room = null; // Sage's evening call

const progressOf = (game) => store.progress[progressKey(store, game.id)];

// ---------- the village screen ----------

function greeting(hour = new Date().getHours()) {
  return hour < 5 ? 'Hello, night owl!' : hour < 12 ? 'Good morning!' : hour < 17 ? 'Good afternoon!' : 'Good evening!';
}

function refresh() {
  $('hello').textContent = greeting();
  $('date').textContent = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  calling = sageCalls(diary.entries);
  const sageFirst = calling && !notNow;
  const done = played(store, dayNumber()).length, next = sageFirst ? remember : BY_ID[suggestion(store, dayNumber())];
  $('acorns').replaceChildren(...Array.from({ length: GOAL }, (_, i) => el(`span.nut${i < done ? '.got' : ''}`, {}, el('img', { src: art.goldAcorn, alt: '' }))));
  $('acorns').setAttribute('aria-label', `${done} of ${GOAL} games done today`);
  $('status').textContent = sageFirst ? 'Sage would love to hear about your day.' : next ? (done ? `${done} of ${GOAL} done today. Next, if you like:` : 'Play any three games, or start here:') : 'All done for today. Well played!';
  $('next').textContent = next ? next.task : 'Pick a game';
  $('next').onclick = () => { wake(); sfx.tap(); if (next) go(next); else openShelf(); };
  $('shelf').hidden = !next;
  for (const [id, label] of Object.entries(world.labels)) label.classList.toggle('calling', id === next?.host || (calling && id === 'sage'));
  measure();
}

// ---------- Sage's evening call ----------

// The part of the screen between the greeting and the panel, where Sage's words may go.
function measure() {
  room = { top: $('version').getBoundingClientRect().bottom + 10, bottom: $('panel').getBoundingClientRect().top - 12, w: $('call').offsetWidth, h: $('call').offsetHeight };
}

// Once a second: is it evening yet, and is it time to call again? Never during a game or a conversation.
function listenForSage() {
  if (document.hidden || busy()) return;
  if (sageCalls(diary.entries) !== calling) refresh();
  measure();
  if (!calling || notNow || performance.now() < nextCall) return;
  nextCall = performance.now() + 40000;
  world.people.sage.hop = 1;
  sfx.yoohoo();
}

// The words float over Sage, or wait at the edge of the screen on Sage's side, with an arrow.
function placeCall() {
  const show = calling && !busy();
  $('call').classList.toggle('show', show);
  if (!show || !room) return;
  const g = world.people.sage.group, p = g.position.clone();
  p.y += g.userData.height + 0.35;
  const behind = p.z > world.camera.position.z - 1;
  const s = behind ? { x: world.w / 2 + (p.x - world.camera.position.x) * 40, y: world.h * 2 } : world.screenOf(p);
  const want = { x: s.x, y: s.y - 44 - room.h / 2 };
  const x = clamp(want.x, room.w / 2 + 10, world.w - room.w / 2 - 10), y = clamp(want.y, room.top + room.h / 2, room.bottom - room.h / 2);
  $('call').style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`;
  const away = s.x < 0 || s.x > world.w || s.y < room.top || s.y > room.bottom;
  $('call').classList.toggle('away', away);
  if (away) $('call-way').style.transform = `rotate(${Math.atan2(s.y - y, s.x - x)}rad)`;
}

// Walk over to whoever has the puzzle, then have a word.
function go(game) {
  if (active) return;
  $('panel').classList.add('walking');
  $('status').textContent = `Off to see ${FACE[game.host]}...`;
  world.visit(game.host, () => meet(game));
}

function meet(game, who = game.host) {
  $('panel').classList.remove('walking');
  refresh();
  world.focusHost(who);
  world.people[who].hop = 1;
  sfx.greet(who, world.people[who].group.userData.kind);
  const saved = progressOf(game);
  talk({
    face: who, name: world.people[who].name,
    text: saved ? 'There you are! We were part way through this one. Shall we carry on?' : game.intro,
    yes: saved ? 'Carry on' : 'Yes, let\'s play', no: 'Not now',
    then: () => play(game), other: () => { notNow = game === remember; refresh(); },
  });
}

function talk({ face, name, text, yes, no, then, other, extra, choices = [] }) {
  const close = () => { $('talk').close(); world.focus(null); document.body.classList.remove('watching'); };
  document.body.classList.add('watching');
  $('talk').replaceChildren(
    el('img.face', { src: art[face], alt: '' }), el('h2', { tabIndex: -1, autofocus: true }, name), el('p', {}, text),
    el('div.shelf', { onclick: (e) => { if (e.target.closest('.pick')) { wake(); sfx.tap(); close(); } } }, choices),
    el('div.answers', {},
      yes && el('button.big', { type: 'button', onclick: () => { wake(); sfx.tap(); close(); then?.(); } }, yes),
      no && el('button.plain.big', { type: 'button', onclick: () => { close(); other?.(); } }, no),
      extra),
  );
  $('talk').showModal();
}

// A villager with one game offers it. One with several lets you choose.
function onPerson(who) {
  if (active) return;
  wake();
  sfx.tap();
  const games = GAMES[who.id];
  $('panel').classList.add('walking');
  $('status').textContent = `Off to see ${who.name}...`;
  world.visit(who.id, () => (games.length > 1 ? offer(who, games) : meet(games[0], who.id)));
}

function offer(who, games) {
  $('panel').classList.remove('walking');
  refresh();
  world.focusHost(who.id);
  who.hop = 1;
  sfx.greet(who.id, who.group.userData.kind);
  talk({ face: who.id, name: who.name, text: CHATTER[who.id], no: 'Not now', choices: games.map((g) => pick(g, progressOf(g) ? 'Carry on where you left off' : g.about, () => play(g))) });
}

const pick = (g, about, onclick) => el('button.pick', { type: 'button', onclick }, el('img', { src: art[g.art], alt: '' }), el('span', {}, el('b', {}, g.title), about));

function makeLabels() {
  for (const id of Object.keys(FACE)) {
    const label = el('div.label', {}, FACE[id]);
    $('labels').append(label);
    world.labels[id] = label;
  }
  world.onFrame = () => {
    const quiet = !!world.focusOn;
    for (const [id, label] of Object.entries(world.labels)) {
      const g = world.people[id].group, p = g.position.clone();
      p.y += g.userData.height + 0.35;
      const s = world.screenOf(p);
      label.style.transform = `translate(${s.x}px,${s.y}px) translate(-50%,-100%)`;
      label.classList.toggle('hidden', !s.shown || quiet);
    }
    placeCall();
  };
}

// ---------- playing a puzzle ----------

function play(game) {
  const key = progressKey(store, game.id);
  let run = store.progress[key];
  if (!run) {
    store.freePlays++;
    run = { hints: 0, slips: 0, state: game.create(levelFor(game.id), rng(`free:${game.id}:${store.freePlays}`), nextTurn(store, dayNumber(), game.id)) };
  }
  let over = false, won = false, told = false, sayTimer;
  const body = el('div.body'), goal = el('p.goal'), note = el('p.note', { role: 'status' }), progress = el('span.progress');
  const persist = () => { if (!over) keepProgress(key, run); };
  const ctx = {
    body, art, sfx, state: run.state,
    save: persist,
    goal: (t) => { goal.textContent = t; },
    progress: (t) => { progress.textContent = t; },
    slip: () => { run.slips++; },
    say: (t) => {
      note.textContent = t;
      note.classList.add('show');
      clearTimeout(sayTimer);
      sayTimer = setTimeout(() => note.classList.remove('show'), 5000);
    },
    // For a game with no clear end: it counts now, and the golden acorn is waiting on the way out.
    count: () => {
      if (!told) plays.finish(game.id);
      told = true;
      if (count(store, dayNumber(), game.id)) won = true;
      save();
    },
    done: (extra) => {
      if (over) return;
      over = true;
      delete store.progress[key];
      if (game.slot) recordResult(game.id, run);
      ctx.count();
      sfx.win();
      setTimeout(() => finish(game, won, extra), 900);
    },
  };
  const hint = el('button.small.hint', { type: 'button', onclick: () => { wake(); if (!over && active?.hint()) { run.hints++; persist(); } } }, 'Hint');
  // A message sits over the instructions, never over the keys, and goes at the next tap.
  $('puzzle').onpointerdown = () => note.classList.remove('show');
  $('puzzle').replaceChildren(
    el('header', {}, el('button.small', { type: 'button', onclick: () => { if (won && !over) finish(game, won); else leave(game === remember); } }, 'Village'), el('div.what', {}, el('h1', {}, game.title), progress), hint),
    el('div.asks', {}, goal), note, body,
  );
  document.body.classList.add('playing');
  world.paused = true;
  setPlaying(true);
  plays.open(game.id);
  active = {};
  active = game.mount(ctx);
  $('puzzle').scrollTop = 0;
}

// `later`: walked away from Sage without writing. The button moves on, until the next game or visit.
function leave(later = false) {
  notNow = later;
  active = null;
  plays.leave();
  $('puzzle').replaceChildren();
  document.body.classList.remove('playing');
  world.paused = false;
  setPlaying(false);
  world.last = performance.now();
  refresh();
}

function finish(game, won, extra) {
  if (!active) return;
  leave();
  const cheers = ['Wonderful!', 'Beautifully done!', 'You did it!', 'Splendid!'];
  const head = cheers[store.freePlays % cheers.length];
  const harder = game.slot && el('button.small', { type: 'button', onclick: (e) => {
    tooEasy(game.id);
    sfx.good();
    e.currentTarget.textContent = 'Got it. Harder next time!';
    e.currentTarget.disabled = true;
  } }, 'That was too easy');
  if (!won) {
    const more = suggestion(store, dayNumber()) ? ' A different game will find you another golden acorn.' : '';
    talk({ extra: harder, face: game.host, name: head, text: `${extra ? extra + ' ' : ''}That was fun. Thank you for playing with me.${more}`, yes: 'Play another', no: 'Back to the village', then: () => play(game) });
    world.focusHost(game.host);
    return;
  }
  world.focusHost(game.host);
  talk({ extra: harder, face: 'goldAcorn', name: head, text: `${extra ? extra + ' ' : ''}${FACE[game.host]} found a golden acorn and planted it for you.`, yes: 'See what grew', then: () => grow() });
}

// Every game that counts leaves flowers. The third one of the day brings something bigger.
function grow() {
  const spot = world.setFlowers(store.flowers);
  world.nudgePlayer();
  const steps = [];
  if (spot) steps.push([spot, 'New flowers are blooming in the village.']);
  if (world.landmarks < store.landmarks) {
    const mark = world.addLandmark();
    store.landmarks = world.landmarks;
    save();
    if (mark) steps.push([mark.position, `Look! The village has ${mark.name}.`]);
  }
  const show = () => {
    const step = steps.shift();
    if (!step) { world.focus(null); $('reveal').hidden = true; document.body.classList.remove('watching'); refresh(); return; }
    world.focus(step[0], steps.length ? 0.7 : 0.85);
    sfx.bloom();
    $('reveal').hidden = false;
    $('reveal').replaceChildren(el('p', {}, step[1]), el('button.big', { type: 'button', onclick: show }, 'Lovely!'));
  };
  document.body.classList.add('watching');
  show();
}

// ---------- shelf and settings ----------

// A shortcut to everything, for anyone who would rather not stroll.
function openShelf() {
  const list = (games) => el('div.shelf', {}, games.map((g) => pick(g, progressOf(g) ? 'Carry on where you left off' : `With ${FACE[g.host]}. ${g.about}`, () => { wake(); $('sheet').close(); play(g); })));
  sheet('All games', el('h3', {}, 'New ones to try'), list(TRIALS), el('h3', {}, 'Village favorites'), list(SHELF));
}

function openSettings() {
  const option = (label, on, pick) => el(`button.option${on ? '.on' : ''}`, { type: 'button', 'aria-pressed': on, onclick: () => { pick(); save(); openSettings(); } }, label);
  const set = store.settings;
  sheet('Settings',
    el('h3', {}, 'Puzzles'), el('div.options', {}, [['Gentler', -1], ['Usual', 0], ['Trickier', 1]].map(([t, v]) => option(t, set.challenge === v, () => { set.challenge = v; }))),
    el('h3', {}, 'Sounds'), el('div.options', {}, option('On', set.sound && set.ambience, () => { set.sound = set.ambience = true; soundChanged(); sfx.good(); }), option('No birdsong', set.sound && !set.ambience, () => { set.sound = true; set.ambience = false; soundChanged(); sfx.good(); }), option('Off', !set.sound, () => { set.sound = false; soundChanged(); })),
    el('h3', {}, 'How to play'),
    el('p', {}, 'Any three different games a day make the village grow, and you choose which. The big yellow button suggests one. You can also tap anywhere in the village to stroll around, or tap any villager to play with them, in any order and as often as you like. There is no clock, and nothing is lost if you stop or skip a day. From five in the evening, Sage calls until you have written about your day.'),
    el('p.version', {}, versionLabel));
}

function sheet(title, ...content) {
  $('sheet').replaceChildren(el('header', {}, el('h2', {}, title), el('button.small', { type: 'button', onclick: () => $('sheet').close() }, 'Close')), ...content.flat());
  if (!$('sheet').open) $('sheet').showModal();
}

// ---------- start ----------

addEventListener('keydown', (e) => {
  if (e.target.closest?.('input, textarea')) return;
  if (!active?.key || e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key === 'Backspace' ? 'ERASE' : e.key === 'Enter' ? 'ENTER' : e.key.toUpperCase();
  if (k === 'ENTER' && e.target.closest?.('button')) return;
  if (/^([A-Z0-9]|ERASE|ENTER)$/.test(k)) { e.preventDefault(); active.key(k); }
});

// Safari on an iPhone can take two quick taps for a request to zoom in, whatever the styles say.
// So the second tap is stopped there, and its button is pressed by hand. Pinching still works.
let tapped = -Infinity, from = [0, 0];
document.addEventListener('touchstart', (e) => { from = [e.touches[0].clientX, e.touches[0].clientY]; }, { passive: true });
document.addEventListener('touchend', (e) => {
  const at = e.changedTouches[0];
  if (e.touches.length || Math.hypot(at.clientX - from[0], at.clientY - from[1]) > 12) { tapped = -Infinity; return; }
  const quick = e.timeStamp - tapped < 500;
  tapped = e.timeStamp;
  if (!quick || !e.cancelable || e.target.closest?.('input, textarea')) return;
  e.preventDefault();
  e.target.closest?.('button')?.click();
}, { passive: false });

// In a game, in a conversation, or on the way to one.
const busy = () => active || document.querySelector('dialog[open]') || document.body.classList.contains('watching') || $('panel').classList.contains('walking');

document.addEventListener('visibilitychange', () => {
  if (document.hidden) return;
  if (world) world.last = performance.now();
  notNow = false;
  // It may be a new day.
  if (art && !busy()) refresh();
});

async function start() {
  try {
    world = new World($('world'), { flowers: store.flowers, landmarkCount: store.landmarks });
    art = world.portraits();
  } catch (error) {
    console.error(error);
    $('loading').replaceChildren(el('p', {}, 'The village could not be drawn here. Please try opening it in an up-to-date Safari or Chrome.'));
    return;
  }
  $('version').textContent = versionLabel;
  makeLabels();
  world.onFrame();
  world.onPerson = onPerson;
  world.onStep = (snow, toSpring) => { sfx.step(snow); nearSpring(toSpring); };
  world.onGround = (x, y) => {
    wake();
    if ($('panel').classList.contains('walking')) { $('panel').classList.remove('walking'); refresh(); }
    const dot = el('i.step', { style: `left:${x}px;top:${y}px` });
    document.body.append(dot);
    setTimeout(() => dot.remove(), 700);
  };
  $('call-face').src = art.sage;
  $('call').onclick = () => { wake(); sfx.tap(); go(remember); };
  addEventListener('resize', measure);
  setInterval(listenForSage, 1000);
  $('shelf').onclick = () => { wake(); sfx.tap(); openShelf(); };
  $('settings').onclick = () => { wake(); sfx.tap(); openSettings(); };
  $('talk').addEventListener('cancel', () => { world.focus(null); document.body.classList.remove('watching'); });
  refresh();
  await document.fonts?.ready;
  $('loading').remove();
  document.body.classList.add('ready');
  if (!store.met) {
    store.met = true;
    save();
    talk({ face: 'hazel', name: 'Welcome to the village!', text: 'We Elder Squirrels buried our acorns all over, and we cannot quite remember where. Could you lend us a paw?', yes: 'I would love to' });
  }
  keepUpToDate(() => !busy(), copied);
}
start();
