// The Rune Vault: three doors, one after another. Read the carvings, then put the gems where they say.
// What she reads on one door helps with the next, for all three share an alphabet.
import { el, svg, rng } from './util.js';
import { keyboard } from './puzzles/keyboard.js';
import { GEMS, STROKES, makeDoors, alphabet, wordsOf, carved, holds } from './runes-logic.js';

const gemIcon = (name) => svg('svg', { viewBox: '0 0 40 34', 'aria-hidden': 'true' },
  svg('path', { d: 'M10 2H30L38 13L20 32L2 13Z', fill: GEMS[name], stroke: '#35264d', 'stroke-width': 3, 'stroke-linejoin': 'round' }),
  svg('path', { d: 'M3 13H37M10 2L14 13L20 31L26 13L30 2M14 13L20 3L26 13', fill: 'none', stroke: '#35264d', 'stroke-width': 1.3, 'stroke-linejoin': 'round', opacity: 0.55 }));
const FREE = ['ETAISNO', 'ETO', '', '']; // letters already read, on the easier levels

export default {
  id: 'runes', title: 'The Rune Doors', host: 'vault', place: 'vault', keeper: 'Flint, who guards the runes',
  task: 'Open the Rune Doors with Flint',
  intro: 'Three doors, and I have forgotten how to open them. The carvings say where each gem goes. Only, some of it is in runes. Each rune is one letter, the same on every door. I have guarded them a hundred winters and never thought to ask what they say!',
  about: 'Decode the runes, then set the gems in the right order',
  worth: 3, // three doors, and none of them quick
  aids: { reveal: (n) => `Reads ${n === 1 ? 'a rune' : `${n} runes`} for you`, strike: () => 'Puts one gem where it belongs' },
  puzzles: [],
  more: (level) => ({ key: `r${Math.floor(Math.random() * 2 ** 32).toString(36)}`, level }),
  create: (key) => ({ key, door: 0, notes: {}, sure: [], row: [], hints: 0, wrong: 0, fixed: [] }),

  mount(ctx) {
    const { state, body, level } = ctx, doors = makeDoors(rng(state.key), level), runeOf = alphabet(rng(`${state.key}runes`));
    const letterOf = Object.fromEntries(Object.entries(runeOf).map(([c, i]) => [i, c]));
    const door = () => doors[state.door];
    const start = () => {
      state.row = door().gems.map(() => null);
      state.fixed = [];
      for (const c of state.door ? '' : FREE[level]) learn(runeOf[c]);
    };
    const learn = (i) => { const c = letterOf[i]; for (const k of Object.keys(state.notes)) if (state.notes[k] === c) delete state.notes[k]; state.notes[i] = c; if (!state.sure.includes(i)) state.sure.push(i); };
    let rune = null, spot = null, gem = null, over = false; // the rune she is reading, the very one she tapped, and the gem in her hand
    if (!state.row.length) start();

    const says = el('div.carvings'), sockets = el('div.sockets'), tray = el('div.gems'), low = el('div.low');
    const go = el('button.big', { type: 'button', onclick: () => turn() }), kb = keyboard((c) => key(c)), done = el('button.big', { type: 'button', onclick: () => { rune = null; draw(); } }, 'Back to the gems');
    body.classList.add('vault');
    body.append(says, low);

    // The runes on this door, in the order they are read.
    const here = () => door().says.flatMap((s) => wordsOf(s).filter((w) => carved(w, state.door)).flatMap((w) => [...w].map((c) => runeOf[c])));
    const glyph = (c, at) => {
      const i = runeOf[c], note = state.notes[i];
      return el(`button.glyph${i === rune ? '.same' : ''}${at === spot && i === rune ? '.here' : ''}${state.sure.includes(i) ? '.sure' : ''}`, { type: 'button', 'aria-label': `Rune ${i + 1}${note ? `, read as ${note}` : ''}`, onclick: () => { if (over) return; ctx.sfx.tap(); rune = i; spot = at; draw(); } },
        svg('svg', { viewBox: '0 0 10 14', 'aria-hidden': 'true' }, svg('path', { d: STROKES[i], fill: 'none', stroke: 'currentColor', 'stroke-width': 1.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })), el('i', {}, note ?? '\u00a0'));
    };
    const draw = () => {
      let at = 0;
      const scroll = says.scrollTop;
      says.replaceChildren(...door().says.map((s) => el(`p.carving${state.off?.includes(s) ? '.off' : ''}`, {}, wordsOf(s).map((w) => (carved(w, state.door) && !over ? el('span.runed', {}, [...w].map((c) => glyph(c, at++))) : el('span', {}, w))))));
      says.scrollTop = scroll;
      ctx.progress(`Door ${state.door + 1} of ${doors.length}`);
      if (rune !== null && !over) {
        const taken = Object.values(state.notes);
        for (const [c, b] of Object.entries(kb.keys)) b.className = `key${state.notes[rune] === c ? ' yes' : taken.includes(c) ? ' no' : ''}`;
        low.replaceChildren(kb.node, done);
        says.querySelector('.here')?.scrollIntoView({ block: 'nearest' });
        return;
      }
      sockets.replaceChildren(...state.row.map((g, i) => el(`button.socket${g ? '.full' : ''}${state.fixed.includes(i) ? '.sure' : ''}`, { type: 'button', style: `--n:${Math.max(5, g?.length ?? 5)}`, 'aria-label': `Place ${i + 1}${g ? `, ${g}` : ', empty'}`, onclick: () => put(i) }, g ? [gemIcon(g), el('b', {}, g)] : null)));
      tray.replaceChildren(...door().gems.map((g) => el(`button.gemstone${g === gem ? '.on' : ''}`, { type: 'button', style: `--n:${Math.max(5, g.length)}`, disabled: state.row.includes(g), 'aria-pressed': g === gem, onclick: () => { if (over) return; ctx.sfx.tap(); gem = gem === g ? null : g; draw(); } }, gemIcon(g), el('b', {}, g))));
      const left = state.row.filter((g) => !g).length;
      go.disabled = left > 0;
      go.textContent = left ? (gem ? `Where does the ${gem} go?` : rune === null && Object.keys(state.notes).length < 2 ? 'Tap a rune to read it' : 'Fill every place') : 'Push the door!';
      low.replaceChildren(el('div.lintel', { 'aria-hidden': 'true' }, el('span', {}, 'LEFT'), el('span', {}, 'RIGHT')), sockets, tray, go);
    };
    const change = () => { state.off = null; ctx.save(); draw(); };
    const put = (i) => {
      if (over || state.fixed.includes(i)) return;
      const was = state.row[i];
      if (!gem && !was) { ctx.say('Pick a gem first, then its place.'); return; }
      state.row[i] = gem;
      gem = gem ? null : was; // an empty hand picks it back up
      ctx.sfx.tap(i + 1);
      change();
    };
    const key = (c) => {
      if (over) return;
      if (c === 'ENTER') { if (rune !== null) { rune = null; draw(); } else turn(); return; }
      if (rune === null) return;
      if (state.sure.includes(rune)) { ctx.say(`That one is ${letterOf[rune]}, for certain.`); return; }
      if (c === 'ERASE') { delete state.notes[rune]; change(); return; }
      if (!/^[A-Z]$/.test(c)) return;
      const holder = Object.keys(state.notes).find((k) => state.notes[k] === c);
      if (holder !== undefined && state.sure.includes(+holder)) { ctx.say(`${c} is a rune you know already.`); return; }
      if (holder !== undefined) delete state.notes[holder];
      state.notes[rune] = c;
      ctx.sfx.tap();
      // On to the next rune that has no letter yet.
      const all = here(), next = all.findIndex((r, i) => i > spot && state.notes[r] === undefined);
      if (next >= 0) { spot = next; rune = all[next]; }
      change();
    };
    const turn = () => {
      if (over || state.row.some((g) => !g)) return;
      const off = door().says.filter((s) => !holds(state.row, s));
      if (off.length) {
        state.wrong++;
        ctx.sfx.soft();
        if (level < 2) state.off = off;
        ctx.say(level < 2 ? 'The door grumbles. The red carvings are not happy.' : 'The door grumbles. That is not what the carvings say.');
        ctx.save();
        draw();
        return;
      }
      for (const i of here()) learn(i); // the door is open, so every rune on it is certain
      if (state.door < doors.length - 1) {
        ctx.sfx.crack();
        state.door++;
        gem = null;
        start();
        ctx.save();
        ctx.say(state.door === 1 ? 'It opens! The runes you read are green now. Keep them, there is another door.' : 'It opens! Everything on the last door is in runes.');
        says.scrollTop = 0;
        draw();
        return;
      }
      over = true;
      ctx.save();
      draw();
      ctx.sfx.gold();
      const end = el('div'), slips = state.hints + state.wrong;
      go.replaceWith(end);
      tray.replaceChildren(el('p.hooray', {}, 'All three doors stand open!'));
      ctx.done(`You opened all three Rune Doors${!slips ? ' without one slip! Flint has never seen that done' : ''}. ${slips ? 'Flint is already carving new ones.' : 'Not in a hundred winters.'}`, true, end, !slips, slips > 6);
    };
    const read = (n) => {
      const all = here(), wrongOrNew = [...new Set(all)].filter((i) => !state.sure.includes(i) && state.notes[i] !== letterOf[i]).sort((a, b) => all.filter((x) => x === b).length - all.filter((x) => x === a).length).slice(0, n);
      if (!wrongOrNew.length) return null;
      wrongOrNew.forEach(learn);
      change();
      return `That rune is ${wrongOrNew.map((i) => letterOf[i]).join(', and that one is ')}.`;
    };
    const place = () => {
      const i = door().row.findIndex((g, k) => !state.fixed.includes(k) && state.row[k] !== g);
      if (i < 0) return null;
      const g = door().row[i], was = state.row.indexOf(g);
      if (was >= 0) state.row[was] = null;
      state.row[i] = g;
      state.fixed.push(i);
      gem = rune = null;
      change();
      return `The ${g} goes there.`;
    };
    draw();
    return {
      key,
      hint() {
        const text = read(1) ?? place();
        if (!text) { ctx.say('Everything is in its place. Push!'); return; }
        state.hints++;
        ctx.save();
        ctx.say(text);
      },
      aid: (verb, n) => (over ? null : verb === 'strike' ? place() : read(n)),
    };
  },
};
