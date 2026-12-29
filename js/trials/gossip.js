// Memory: get to know newcomers over three village days, and keep them straight.
import { el } from '../util.js';
import { opening } from './cast.js';

const FACES = ['player', 'capy', 'gravyAwake', 'capyTowel', 'biscuitAwake', 'capyFlower', 'dumplingAwake', 'capySleepy'];
const NAMES = ['Poppy', 'Basil', 'Juniper', 'Otis', 'Fern', 'Rufus', 'Olive', 'Hugo', 'Tansy', 'Monty'];
const JOBS = ['baker', 'postmaster', 'florist', 'clockmaker', 'librarian', 'beekeeper', 'potter', 'fiddler', 'tailor', 'gardener'];
const LOVES = ['ghost stories', 'pickled onions', 'ballroom dancing', 'thunderstorms', 'card tricks', 'old maps', 'yodeling', 'plum jam', 'stargazing', 'very loud hats'];
const PLANS = [[2, 1, 1], [2, 2, 1], [3, 2, 1], [3, 2, 1], [3, 2, 2], [3, 3, 2], [4, 2, 2]]; // newcomers each day
const ASK = [3, 4, 5];

export default {
  id: 'gossip', title: 'Village gossip', art: 'clover', host: 'clover', slot: 'trial',
  task: "Meet the newcomers with Clover",
  intro: 'So many newcomers, and I hear all the news from the hot spring. Shall I introduce you?',
  about: 'Meet newcomers and remember who is who',

  create(level, r) {
    const plan = PLANS[level], n = plan.reduce((a, b) => a + b), faces = r.shuffle(FACES), names = r.shuffle(NAMES), jobs = r.shuffle(JOBS), loves = r.shuffle(LOVES);
    const folk = Array.from({ length: n }, (_, i) => ({ face: faces[i], name: names[i], job: jobs[i], love: loves[i], cousin: i ? r.int(i) : null }));
    const swap = r.int(plan[0]); // someone from the first day changes jobs on the third
    return { plan, folk, swap, newJob: jobs[n], seed: r.int(1e9), order: Array.from({ length: 60 }, () => r()) };
  },

  mount(ctx) {
    const { body, art } = ctx, { plan, swap, newJob, order } = ctx.state, folk = ctx.state.folk.map((f) => ({ ...f }));
    let day = 0, known = 0, k = 0, current = null;
    const chance = () => order[k++ % order.length];
    const pick = (list) => list[Math.floor(chance() * list.length)];
    const shuffled = (list) => list.map((x) => [chance(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
    const card = (f, text, button, then) => {
      ctx.goal(text);
      body.replaceChildren(el('div.scene', {}, el('img', { src: art[f.face], alt: '' }), el('h2', {}, f.name), el('button.big', { type: 'button', onclick: then }, button)));
    };

    const morning = () => {
      ctx.progress(`Day ${day + 1} of 3`);
      const fresh = folk.slice(known, known + plan[day]), news = [];
      for (const f of fresh) news.push(() => card(f, `This is ${f.name}, the ${f.job}. ${f.name} loves ${f.love}${f.cousin === null ? '' : `, and is ${folk[f.cousin].name}'s cousin`}.`, 'Nice to meet you', next));
      if (day === 2) news.push(() => { const f = folk[swap]; f.job = newJob; card(f, `Have you heard? ${f.name} has a new job, and is now the ${newJob}.`, 'Well, well!', next); });
      const next = () => { ctx.sfx.tap(); const show = news.shift(); if (show) show(); else { known += plan[day]; quiz(ASK[day], new Set()); } };
      next();
    };

    // Later questions lean on people from earlier days, and on two facts at once.
    const question = (asked) => {
      for (let tries = 0; tries < 80; tries++) {
        const old = day && chance() < 0.65, i = Math.floor(chance() * (old ? known - plan[day] : known)), f = folk[i];
        const c = f.cousin === null ? null : folk[f.cousin];
        const kinds = [
          { q: 'What is this villager called?', face: f, right: f.name, from: folk.slice(0, known).map((x) => x.name) },
          { q: `Who is the ${f.job}?`, right: f, from: folk.slice(0, known) },
          { q: `Who loves ${f.love}?`, right: f, from: folk.slice(0, known) },
          { q: `What does ${f.name} love?`, right: f.love, from: folk.slice(0, known).map((x) => x.love) },
        ];
        if (c && day) kinds.splice(0, 2,
          { q: `The ${f.job}'s cousin is at the door. Who is it?`, right: c, from: folk.slice(0, known), only: folk.slice(0, known).filter((x) => x.cousin === i).length === 0 },
          { q: `You need a gift for ${f.name}'s cousin. What would they love?`, right: c.love, from: folk.slice(0, known).map((x) => x.love), only: folk.slice(0, known).filter((x) => x.cousin === i).length === 0 });
        const one = pick(kinds);
        if (one.only === false || asked.has(one.q)) continue;
        asked.add(one.q);
        return one;
      }
      return null;
    };

    const quiz = (left, asked) => {
      const one = left && question(asked);
      if (!one) return evening();
      current = one;
      ctx.goal(one.q);
      ctx.progress(`Day ${day + 1} of 3`);
      const faces = typeof one.right === 'object';
      const others = shuffled(one.from.filter((x) => x !== one.right)).slice(0, faces ? 5 : 3);
      const choices = shuffled([one.right, ...others]).map((x) => {
        const b = el(faces ? 'button.who' : 'button.big.plain', { type: 'button', onclick: () => {
          if (b.disabled || body.querySelector('.right')) return;
          if (x !== one.right) { b.disabled = true; b.classList.add('faded'); ctx.slip(); ctx.sfx.soft(); ctx.say('Not that one. Have another think.'); return; }
          b.classList.add('right');
          ctx.sfx.good();
          setTimeout(() => body.isConnected && quiz(left - 1, asked), 800);
        } }, faces ? el('img', { src: art[x.face], alt: x.name }) : x);
        b.answer = x;
        return b;
      });
      body.replaceChildren(...(one.face ? [el('div.scene.slim', {}, el('img', { src: art[one.face.face], alt: '' }))] : []),
        faces ? el('div.cards.people', { style: `--cols:${choices.length <= 4 ? 2 : 3};--rows:2` }, choices) : el('div.answers.stack-up', {}, choices));
    };

    const evening = () => {
      current = null;
      if (++day === 3) { ctx.goal('You know everyone in the village now!'); return ctx.done('You kept everyone straight.'); }
      opening(ctx, day === 1 ? 'tree' : 'house', [day === 1 ? 'The sun goes down. A new morning comes.' : 'Another day goes by in the village.', day === 1 ? 'More newcomers have arrived, and yesterday\'s friends will be back.' : 'One last batch of news, then the trickiest questions of all.'], 'Good morning', morning);
    };

    opening(ctx, 'clover', ['Clover knows everyone, and soon you will too.', 'You will meet newcomers over three village days. Remember their names, jobs, loves and cousins.', 'People you meet on the first day will come back later.'], 'Meet the first one', morning);
    return { hint() {
      if (!current) { ctx.say('Take as long as you like to get to know them.'); return false; }
      const wrong = [...body.querySelectorAll('button')].filter((b) => b.answer !== current.right && !b.disabled);
      wrong.slice(0, Math.ceil(wrong.length / 2)).forEach((b) => { b.disabled = true; b.classList.add('faded'); });
      ctx.say('It is not one of the faded ones.', false);
      return true;
    } };
  },
};
