// Recall: jot down what you did, and be asked about it a week later.
import { el, dayNumber, plural } from '../util.js';
import { diary, keep, write, settle, due, remove, connect, inAccount } from '../diary.js';
import { clearlySame, plain } from '../fuzzy.js';
import { getReady, sameMeaning, canAsk } from '../meaning.js';
import { canAdd, startsFresh, steps, oneTap, add } from '../homescreen.js';

const dateOf = (day) => new Date(day * 864e5).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC' });
const ago = (n) => (n <= 0 ? 'today' : n === 1 ? 'yesterday' : n === 7 ? 'one week ago' : n % 7 ? `${n} days ago` : `${n / 7} weeks ago`);
const letters = (text) => text.replace(/[\p{L}\p{N}]+/gu, (w) => (w.length < 4 ? w : w[0] + '_'.repeat(Math.min(w.length - 1, 9))));

export default {
  id: 'remember', title: 'What did I do?', art: 'sage', host: 'sage', slot: null,
  task: "Tell Sage about your day",
  intro: 'We tortoises never forget. Tell me what you did today, and in a week I will ask you about it.',
  about: 'Write down your day, and recall it next week',

  create() { return {}; },

  mount(ctx) {
    const { body } = ctx;
    let showHint = null, atHome = false;
    getReady();

    const home = (message) => {
      showHint = null;
      atHome = true;
      const waiting = due(), n = diary.entries.length;
      ctx.goal(message ?? (waiting.length ? 'I have a question for you about a day gone by.' : 'Write down something you did, and I will ask you about it in a week.'));
      ctx.progress('');
      body.replaceChildren(el('div.scene', {}, el('img', { src: ctx.art.sage, alt: '' }),
        waiting.length ? el('button.big', { type: 'button', onclick: () => ask(waiting[0]) }, 'What did I do?') : '',
        el(`button.big${waiting.length ? '.plain' : ''}`, { type: 'button', onclick: begin }, 'Write about today'),
        n && !waiting.length ? el('button.small', { type: 'button', onclick: () => ask(diary.entries.at(-1), true) }, 'Pretend a week has passed') : '',
        n ? el('button.small', { type: 'button', onclick: pages }, 'Open my diary') : ''));
    };

    // Before the first page, suggest the home screen, once. It is only a suggestion.
    const begin = () => (canAdd() && !diary.entries.length && !diary.draft && !diary.suggested ? suggest() : compose());
    const suggest = () => {
      showHint = null;
      atHome = false;
      ctx.goal('Shall we put the game on your home screen first? Your diary is safer there.');
      const on = () => { diary.suggested = true; keep(); compose(); };
      const tap = oneTap();
      body.replaceChildren(el('div.asking', {},
        tap ? el('button.big', { type: 'button', onclick: async () => { if (await add().catch(() => false)) ctx.say('Done! Look for Squirrels on your home screen.'); on(); } }, 'Add it for me')
          : el('ol.steps', {}, steps().map((s) => el('li', {}, s))),
        startsFresh() ? el('p.recall-clue', {}, 'The game on your home screen begins anew, so it is best to do this before you write.') : '',
        el(`button.${tap ? 'small' : 'big.plain'}`, { type: 'button', onclick: on }, 'Not now, let me write')));
    };

    const compose = () => {
      showHint = null;
      atHome = false;
      ctx.goal('What did you do today? One thing is plenty.');
      const text = el('textarea.answer', { rows: 3, maxLength: 400, placeholder: 'Today I...', 'aria-label': 'What did you do today?', value: diary.draft });
      text.addEventListener('input', () => { diary.draft = text.value; keep(); });
      const more = el('input.answer', { type: 'text', maxLength: 120, autocomplete: 'off', placeholder: 'Names and places, if any', 'aria-label': 'Who were you with, or where were you?' });
      body.replaceChildren(el('div.asking', {}, text, el('label', {}, 'Who were you with, or where were you?', more),
        el('button.big', { type: 'button', onclick: async (e) => {
          if (!plain(text.value)) return ctx.say('Write a few words first.');
          e.currentTarget.disabled = true;
          const kept = await write(text.value.trim(), more.value.trim());
          if (!text.isConnected) return;
          ctx.sfx.good();
          if (kept) ctx.count();
          home(kept ? `Saved! I will ask you about it on ${dateOf(dayNumber() + 7)}.` : 'I could not save that. This browser is not letting the game keep anything.');
        } }, 'Save it'), el('button.small', { type: 'button', onclick: () => home() }, 'Go back')));
    };

    const ask = (entry, pretend = false) => {
      atHome = false;
      const now = pretend ? entry.day + 7 : dayNumber();
      // Several notes from one day: recalling any of them counts.
      const pool = pretend ? [entry] : due().filter((e) => e.day === entry.day);
      let help = 0, busy = null, target = entry;
      ctx.goal(`It was ${dateOf(entry.day)}, ${ago(now - entry.day)}. What did you do?`);
      ctx.progress(pretend ? 'Pretending it is next week' : '');
      const text = el('textarea.answer', { rows: 2, maxLength: 400, placeholder: 'I think I...', 'aria-label': 'What did you do?' });
      const clue = el('p.recall-clue');
      const go = el('button.big', { type: 'button', onclick: () => check() }, 'Check');
      body.replaceChildren(el('div.asking', {}, text, go, clue,
        el('button.small', { type: 'button', onclick: () => {
          const answer = busy && text.value.trim();
          busy?.abort();
          reveal(answer ? null : false, answer);
        } }, 'Tell me what I wrote')));
      showHint = () => {
        if (busy) return false;
        help++;
        if (help === 1 && entry.more) clue.textContent = `A little help: ${entry.more}`;
        else { help = Math.max(help, 2); clue.textContent = `It looked like this: ${letters(entry.text)}`; }
        return true;
      };

      const check = async () => {
        if (busy) return;
        const answer = text.value.trim();
        if (!plain(answer)) return ctx.say('Even one word is a good start.');
        busy = new AbortController();
        go.disabled = true;
        go.textContent = 'Thinking...';
        const verdict = await sameMeaning(answer, pool.map((e) => (e.more ? `${e.text} (${e.more})` : e.text)), busy.signal);
        if (!text.isConnected) return;
        // Claude judges the answer. Without Claude, only a clear match counts, and otherwise the writer decides.
        const sure = verdict ? null : pool.find((e) => clearlySame(answer, e.text));
        target = sure ?? pool[verdict?.which] ?? entry;
        reveal(sure || verdict?.match === 'yes' ? true : null, answer);
      };

      // true: remembered. false: gave up. null: the writer is the best judge.
      const reveal = (right, answer) => {
        showHint = null;
        const end = (remembered) => {
          if (!pretend) settle(target, remembered);
          if (remembered) ctx.sfx.good();
          if (remembered) return ctx.done('You remembered!');
          ctx.count();
          home('No matter. I will ask you about that one again soon.');
        };
        ctx.goal(right ? 'Yes! That is what you wrote about.' : right === null ? 'Here is what you wrote. Is it what you had in mind?' : 'Here is what you wrote that day.');
        body.replaceChildren(el('div.scene', {},
          answer ? el('div.page', {}, el('small', {}, 'You said'), el('p', {}, answer)) : '',
          el('div.page', {}, el('small', {}, 'You wrote'), el('p', {}, target.text), target.more ? el('p', {}, target.more) : ''),
          right === null ? [el('button.big', { type: 'button', onclick: () => end(true) }, 'Yes, that is it'), el('button.big.plain', { type: 'button', onclick: () => end(false) }, 'No, I had forgotten')]
            : el('button.big', { type: 'button', onclick: () => end(right) }, right ? 'Hooray!' : 'Now I remember')));
      };
    };

    const pages = () => {
      showHint = null;
      atHome = false;
      ctx.goal(inAccount() ? 'Your diary. It is kept privately in your Claude account.' : 'Your diary. It is kept only in this browser, on this device.');
      ctx.progress(plural(diary.entries.length, 'page'));
      const copy = el('button.small', { type: 'button', onclick: async () => {
        const all = diary.entries.map((e) => `${dateOf(e.day)}: ${e.text}${e.more ? ` (${e.more})` : ''}`).join('\n');
        try { await navigator.clipboard.writeText(all); ctx.say('Copied. You can paste it into a message or a note to keep it safe.'); } catch { ctx.say('Copying did not work in this browser.'); }
      } }, 'Copy it all');
      body.replaceChildren(el('div.stories', {}, [...diary.entries].reverse().map((e) => {
        const tear = el('button.small', { type: 'button', onclick: () => {
          if (tear.textContent === 'Remove') { tear.textContent = 'Sure?'; return; }
          remove(e.id);
          if (diary.entries.length) pages(); else home();
        } }, 'Remove');
        return el('div.story', {}, el('p', {}, el('b', {}, dateOf(e.day)), el('br'), e.text, e.more ? ` (${e.more})` : ''), tear);
      })), el('p.recall-clue', {}, canAsk() ? 'When I ask about a day, Claude reads your answer and your note to see if they match.' : 'Copy it now and then to keep it safe, in case this browser is ever cleared.'),
      canAdd() && startsFresh() ? el('p.recall-clue', {}, 'If you add the game to your home screen, copy your diary first. The one there starts empty.') : '', el('div.duo', {}, copy, el('button.small', { type: 'button', onclick: () => home() }, 'Go back')));
    };

    home();
    connect().then((linked) => { if (linked && atHome && body.isConnected) home(); });
    return { hint() { if (showHint) return showHint(); ctx.say('Hints are for when I ask you about a day.', false); return false; } };
  },
};
