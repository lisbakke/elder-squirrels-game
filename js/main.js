// Ties the village, the daily plan and the puzzles together.
import { World } from './world.js';
import { el, rng, dayNumber, mod } from './util.js';
import { store, save, levelFor, recordResult, tooEasy, keepProgress, dropOldProgress } from './store.js';
import { sfx, wake, speak, hush, canSpeak } from './sound.js';
import acorns from './puzzles/acorns.js';
import pairs from './puzzles/pairs.js';
import trios from './puzzles/trios.js';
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
const PLAN = { memory: [acorns, pairs], attention: [trios, cats], words: [crossword, sudoku, secretword, blossom] };
const SLOTS = Object.keys(PLAN);
const SHELF = [crossword, sudoku, secretword, blossom, trios, cats, acorns, pairs];
const TRIALS = [names, remember, heist, cafe, gossip, map, blind]; // being tried out, not in the daily plan
const FACE = { hazel: 'Hazel', yuzu: 'Yuzu', walnut: 'Walnut', biscuit: 'Biscuit', maple: 'Maple', bramble: 'Bramble', mochi: 'Mochi', clover: 'Clover', dumpling: 'Dumpling', luna: 'Luna', truffle: 'Truffle', scout: 'Scout', sage: 'Sage' };
// Everybody in the village has something to play, at any time and in any order.
const GAMES = {};
for (const g of [...SHELF, ...TRIALS]) (GAMES[g.host] ??= []).push(g);
GAMES.gravy = GAMES.biscuit;
const CHATTER = {
  hazel: 'It is lovely to see you, dear. What shall we do?',
  walnut: 'Ah, a fellow reader! Which one shall we do together?',
};

let today = dayNumber(), world, art, active = null;

const finished = () => store.days[today] ?? [];
const gameFor = (slot) => PLAN[slot][mod(today, PLAN[slot].length)];
const nextSlot = () => SLOTS.find((s) => !finished().includes(s)) ?? null;

// ---------- the village screen ----------

function greeting(hour = new Date().getHours()) {
  return hour < 5 ? 'Hello, night owl!' : hour < 12 ? 'Good morning!' : hour < 17 ? 'Good afternoon!' : 'Good evening!';
}

function refresh() {
  $('hello').textContent = greeting();
  $('date').textContent = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  const done = finished().length, slot = nextSlot();
  $('acorns').replaceChildren(...SLOTS.map((s) => el(`span.nut${finished().includes(s) ? '.got' : ''}`, {}, el('img', { src: art.goldAcorn, alt: '' }))));
  $('acorns').setAttribute('aria-label', `${done} of 3 puzzles done today`);
  $('status').textContent = slot ? (done ? `${done} of 3 done today. Next, if you like:` : 'Tap anyone to play, or start here:') : 'All done for today. Well played!';
  $('next').textContent = slot ? gameFor(slot).task : 'Pick a game';
  $('next').onclick = () => { wake(); sfx.tap(); if (slot) go(gameFor(slot), slot); else openShelf(); };
  $('shelf').hidden = !slot;
  for (const [id, label] of Object.entries(world.labels)) label.classList.toggle('calling', !!slot && id === gameFor(slot).host);
}

// Walk over to whoever has the puzzle, then have a word.
function go(game, slot = null) {
  if (active) return;
  $('panel').classList.add('walking');
  $('status').textContent = `Off to see ${FACE[game.host]}...`;
  world.visit(game.host, () => meet(game, slot));
}

function meet(game, slot, who = game.host) {
  $('panel').classList.remove('walking');
  refresh();
  world.focusHost(who);
  world.people[who].hop = 1;
  const saved = store.progress[keyFor(game, slot)];
  talk({
    face: who, name: world.people[who].name,
    text: saved ? 'There you are! We were part way through this one. Shall we carry on?' : game.intro,
    yes: saved ? 'Carry on' : 'Yes, let\'s play', no: 'Not now',
    then: () => play(game, slot),
  });
}

function talk({ face, name, text, yes, no, then, other, extra, choices = [] }) {
  const close = () => { hush(); $('talk').close(); world.focus(null); document.body.classList.remove('watching'); };
  document.body.classList.add('watching');
  $('talk').replaceChildren(
    el('img.face', { src: art[face], alt: '' }), el('h2', { tabIndex: -1, autofocus: true }, name), el('p', {}, text), ear(() => text),
    el('div.shelf', { onclick: (e) => { if (e.target.closest('.pick')) { wake(); sfx.tap(); close(); } } }, choices),
    el('div.answers', {},
      yes && el('button.big', { type: 'button', onclick: () => { wake(); sfx.tap(); close(); then?.(); } }, yes),
      no && el('button.plain.big', { type: 'button', onclick: () => { close(); other?.(); } }, no),
      extra),
  );
  $('talk').showModal();
}

const ear = (words) => canSpeak && el('button.small.ear', { type: 'button', onclick: () => speak(words()) }, 'Read to me');

// A villager with one game offers it. One with several lets you choose.
function onPerson(who) {
  if (active) return;
  wake();
  if (who.group.userData.kind === 'tomcat') sfx.purr(); else sfx.tap();
  const games = GAMES[who.id];
  $('panel').classList.add('walking');
  $('status').textContent = `Off to see ${who.name}...`;
  world.visit(who.id, () => (games.length > 1 ? offer(who, games) : meet(games[0], dueSlot(games[0]), who.id)));
}

// The daily slot this game would fill, if it is one of today's and still to do.
const dueSlot = (game) => SLOTS.find((s) => gameFor(s) === game && !finished().includes(s)) ?? null;

function offer(who, games) {
  $('panel').classList.remove('walking');
  refresh();
  world.focusHost(who.id);
  who.hop = 1;
  talk({ face: who.id, name: who.name, text: CHATTER[who.id], no: 'Not now', choices: games.map((g) => {
    const slot = dueSlot(g), saved = store.progress[keyFor(g, slot)];
    return pick(g, saved ? 'Carry on where you left off' : slot ? 'One of today\'s puzzles' : g.about, () => play(g, slot));
  }) });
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
  };
}

// ---------- playing a puzzle ----------

const keyFor = (game, slot) => (slot ? `${today}:${game.id}` : `free:${game.id}`);

function play(game, slot) {
  const key = keyFor(game, slot);
  let run = store.progress[key];
  if (!run) {
    if (!slot) store.freePlays++;
    const seed = slot ? `${today}:${game.id}` : `free:${game.id}:${store.freePlays}`;
    // Daily puzzles walk through the word lists in order, so they do not repeat for months.
    const turn = slot ? Math.floor(today / PLAN[slot].length) : 7 + store.freePlays * 3 + today;
    run = { hints: 0, slips: 0, state: game.create(levelFor(game.id), rng(seed), turn) };
  }
  let over = false, sayTimer;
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
    done: (extra) => {
      if (over) return;
      over = true;
      delete store.progress[key];
      if (game.slot) recordResult(game.id, run);
      if (slot) {
        store.days[today] = [...new Set([...finished(), slot])];
        store.flowers++;
      }
      save();
      sfx.win();
      setTimeout(() => finish(game, slot, extra), 900);
    },
  };
  const hint = el('button.small.hint', { type: 'button', onclick: () => { wake(); if (!over && active?.hint()) { run.hints++; persist(); } } }, 'Hint');
  // A message sits over the instructions, never over the keys, and goes at the next tap.
  $('puzzle').onpointerdown = () => note.classList.remove('show');
  $('puzzle').replaceChildren(
    el('header', {}, el('button.small', { type: 'button', onclick: () => leave() }, 'Village'), el('div.what', {}, el('h1', {}, game.title), progress), hint),
    el('div.asks', {}, goal, ear(() => goal.textContent)), note, body,
  );
  document.body.classList.add('playing');
  world.paused = true;
  active = {};
  active = game.mount(ctx);
  $('puzzle').scrollTop = 0;
}

function leave() {
  hush();
  active = null;
  $('puzzle').replaceChildren();
  document.body.classList.remove('playing');
  world.paused = false;
  world.last = performance.now();
  refresh();
}

function finish(game, slot, extra) {
  if (!active) return;
  leave();
  const cheers = ['Wonderful!', 'Beautifully done!', 'You did it!', 'Splendid!'];
  const head = cheers[(store.flowers + store.freePlays) % cheers.length];
  const harder = game.slot && el('button.small', { type: 'button', onclick: (e) => {
    tooEasy(game.id);
    sfx.good();
    e.currentTarget.textContent = 'Got it. Harder next time!';
    e.currentTarget.disabled = true;
  } }, 'That was too easy');
  if (!slot) {
    talk({ extra: harder, face: game.host, name: head, text: `${extra ? extra + ' ' : ''}That was fun. Thank you for playing with me.`, yes: 'Play another', no: 'Back to the village', then: () => play(game, null) });
    world.focusHost(game.host);
    return;
  }
  world.focusHost(game.host);
  talk({ extra: harder, face: 'goldAcorn', name: head, text: `${extra ? extra + ' ' : ''}${FACE[game.host]} found a golden acorn and planted it for you.`, yes: 'See what grew', then: () => grow() });
}

// Every finished puzzle leaves flowers. The third one of the day brings something bigger.
function grow() {
  const spot = world.setFlowers(store.flowers);
  world.nudgePlayer();
  const allDone = finished().length === SLOTS.length;
  const steps = [];
  if (spot) steps.push([spot, 'New flowers are blooming in the village.']);
  if (allDone) {
    const mark = world.landmarks < store.landmarks + 1 ? world.addLandmark() : null;
    store.landmarks = world.landmarks;
    save();
    if (mark) steps.push([mark.position, `Look! The village has ${mark.name}.`]);
  }
  const show = () => {
    const step = steps.shift();
    if (!step) { world.focus(null); $('reveal').hidden = true; document.body.classList.remove('watching'); refresh(); return; }
    world.focus(step[0], steps.length ? 0.7 : 0.85);
    sfx.good();
    $('reveal').hidden = false;
    $('reveal').replaceChildren(el('p', {}, step[1]), el('button.big', { type: 'button', onclick: show }, 'Lovely!'));
  };
  document.body.classList.add('watching');
  show();
}

// ---------- shelf and settings ----------

// A shortcut to everything, for anyone who would rather not stroll.
function openShelf() {
  const list = (games) => el('div.shelf', {}, games.map((g) => {
    const slot = dueSlot(g);
    return pick(g, store.progress[keyFor(g, slot)] ? 'Carry on where you left off' : `With ${FACE[g.host]}. ${g.about}`, () => { wake(); $('sheet').close(); play(g, slot); });
  }));
  sheet('All games', el('h3', {}, 'New ones to try'), list(TRIALS), el('h3', {}, 'Village favorites'), list(SHELF));
}

function openSettings() {
  const option = (label, on, pick) => el(`button.option${on ? '.on' : ''}`, { type: 'button', 'aria-pressed': on, onclick: () => { pick(); save(); openSettings(); } }, label);
  const set = store.settings;
  sheet('Settings',
    el('h3', {}, 'Puzzles'), el('div.options', {}, [['Gentler', -1], ['Usual', 0], ['Trickier', 1]].map(([t, v]) => option(t, set.challenge === v, () => { set.challenge = v; }))),
    el('h3', {}, 'Sounds'), el('div.options', {}, option('On', set.sound, () => { set.sound = true; wake(); sfx.good(); }), option('Off', !set.sound, () => { set.sound = false; })),
    el('h3', {}, 'How to play'),
    el('p', {}, 'Tap the big yellow button and you will be taken to the next puzzle. You can also tap anywhere in the village to stroll around, or tap any villager to play with them, in any order and as often as you like. There is no clock, and nothing is lost if you stop or skip a day.'));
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

document.addEventListener('visibilitychange', () => {
  if (document.hidden) { hush(); return; }
  if (world) world.last = performance.now();
  if (dayNumber() !== today && !active && !document.querySelector('dialog[open]') && !document.body.classList.contains('watching')) {
    today = dayNumber();
    dropOldProgress(today);
    refresh();
  }
});

async function start() {
  dropOldProgress(today);
  try {
    world = new World($('world'), { flowers: store.flowers, landmarkCount: store.landmarks });
    art = world.portraits();
  } catch (error) {
    console.error(error);
    $('loading').replaceChildren(el('p', {}, 'The village could not be drawn here. Please try opening it in an up-to-date Safari or Chrome.'));
    return;
  }
  makeLabels();
  world.onFrame();
  world.onPerson = onPerson;
  world.onGround = (x, y) => {
    wake();
    if ($('panel').classList.contains('walking')) { $('panel').classList.remove('walking'); refresh(); }
    const dot = el('i.step', { style: `left:${x}px;top:${y}px` });
    document.body.append(dot);
    setTimeout(() => dot.remove(), 700);
  };
  $('shelf').onclick = () => { wake(); openShelf(); };
  $('settings').onclick = () => { wake(); openSettings(); };
  $('talk').addEventListener('cancel', () => { hush(); world.focus(null); document.body.classList.remove('watching'); });
  refresh();
  await document.fonts?.ready;
  $('loading').remove();
  document.body.classList.add('ready');
  if (!store.met) {
    store.met = true;
    save();
    talk({ face: 'hazel', name: 'Welcome to the village!', text: 'We Elder Squirrels buried our acorns all over, and we cannot quite remember where. Could you lend us a paw?', yes: 'I would love to' });
  }
}
start();
