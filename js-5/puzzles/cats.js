// Planning: slide the sleeping tomcats aside so the acorn cart can roll out.
import { el, svg, mod } from '../util.js';
import { boards } from '../data/catboards.js';
import { solve, room, moved, isOut } from './cats-solver.js';

const COATS = [['#f0963c', '#cf6f22', '#fff0d2'], ['#8d95a3', '#68707f', '#f4f4f4'], ['#5a5666', '#454250', '#ffffff'], ['#f3dcb4', '#dbb983', '#ffffff'], ['#b07a50', '#8a5a3b', '#fff0d2']];
const INK = '#3b2622';

function catPicture(n, down, [fur, stripe, light]) {
  // Drawn lying to the right, then turned for cats who lie up and down.
  const L = n * 100;
  const g = svg('g', { transform: down ? `translate(100 0) rotate(90)` : '' });
  const add = (tag, a) => g.append(svg(tag, { stroke: INK, 'stroke-width': 5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', ...a }));
  add('path', { d: `M26 62 Q2 60 8 34 Q12 18 24 24`, fill: 'none', stroke: INK, 'stroke-width': 24 });
  add('path', { d: `M26 62 Q2 60 8 34 Q12 18 24 24`, fill: 'none', stroke: fur, 'stroke-width': 14 });
  add('rect', { x: 14, y: 10, width: L - 50, height: 80, rx: 40, fill: fur });
  for (let x = 46; x < L - 90; x += 26) add('path', { d: `M${x} 13 Q${x + 9} 30 ${x} 44`, fill: 'none', stroke: stripe, 'stroke-width': 9 });
  const h = L - 48;
  const face = svg('g', { transform: down ? `rotate(-90 ${h} 50)` : '' });
  const put = (tag, a) => face.append(svg(tag, { stroke: INK, 'stroke-width': 5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', ...a }));
  for (const s of [-1, 1]) put('path', { d: `M${h + s * 37} 34 L${h + s * 33} 4 L${h + s * 10} 18 Z`, fill: fur });
  put('ellipse', { cx: h, cy: 52, rx: 42, ry: 37, fill: fur });
  put('ellipse', { cx: h, cy: 66, rx: 21, ry: 14, fill: light, stroke: 'none' });
  for (const s of [-1, 1]) put('path', { d: `M${h + s * 17 - 8} 46 q8 8 16 0`, fill: 'none', 'stroke-width': 4.5 });
  put('path', { d: `M${h - 5} 58 h10 l-5 6 z`, fill: '#f0958c', 'stroke-width': 3 });
  put('path', { d: `M${h - 9} 69 q4.5 5 9 0 q4.5 5 9 0`, fill: 'none', 'stroke-width': 3.5 });
  g.append(face);
  return g;
}

function cartPicture() {
  const g = svg('g');
  const add = (tag, a) => g.append(svg(tag, { stroke: INK, 'stroke-width': 5, 'stroke-linejoin': 'round', ...a }));
  for (const x of [50, 150]) for (const y of [14, 86]) add('rect', { x: x - 17, y: y - 8, width: 34, height: 16, rx: 7, fill: '#6d432d' });
  add('rect', { x: 10, y: 18, width: 180, height: 64, rx: 14, fill: '#d99a5b' });
  add('rect', { x: 22, y: 28, width: 156, height: 44, rx: 8, fill: '#8f6042' });
  for (const [x, y] of [[48, 44], [80, 56], [110, 42], [142, 55]]) {
    add('ellipse', { cx: x, cy: y + 4, rx: 15, ry: 17, fill: '#ffc935', 'stroke-width': 4 });
    add('path', { d: `M${x - 17} ${y + 1} Q${x} ${y - 27} ${x + 17} ${y + 1} Z`, fill: '#e09a1c', 'stroke-width': 4 });
  }
  return g;
}

export default {
  id: 'cats', title: 'Sleepy tomcats', art: 'biscuit', host: 'biscuit', slot: 'attention',
  task: 'Roll the acorn cart past the tomcats',
  intro: 'Mrrow. We tomcats fell asleep all around the acorn cart. Slide us aside gently and it can roll right out.',
  about: 'Slide the cats aside and roll the cart out',

  create(level, r, turn) { const list = boards[level]; return { pieces: list[mod(turn * 5 + level, list.length)], start: null, moves: 0 }; },

  mount(ctx) {
    const { state, body } = ctx;
    state.start ??= state.pieces;
    const yard = svg('svg', { viewBox: '-14 -14 676 628', class: 'yard' });
    yard.append(svg('rect', { x: -8, y: -8, width: 616, height: 616, rx: 24, fill: '#bfe383', stroke: INK, 'stroke-width': 8 }));
    for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++) yard.append(svg('rect', { x: x * 100 + 5, y: y * 100 + 5, width: 90, height: 90, rx: 18, fill: '#a9d66b' }));
    yard.append(svg('rect', { x: 596, y: 202, width: 60, height: 196, fill: '#f1dcae' }), svg('rect', { x: 0, y: 205, width: 600, height: 90, rx: 18, fill: '#f1dcae' }));
    yard.lastChild.previousSibling.setAttribute('height', 96);
    const go = svg('path', { d: 'M614 226 l26 24 l-26 24', fill: 'none', stroke: INK, 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    yard.append(go);
    const nodes = state.pieces.map(([, , n, d], k) => {
      const g = svg('g', { class: 'slider', 'aria-label': k ? 'Sleeping tomcat' : 'Acorn cart' });
      g.append(svg('rect', { width: d ? 100 : n * 100, height: d ? n * 100 : 100, fill: 'transparent' }), k ? catPicture(n, d, COATS[(k - 1) % COATS.length]) : cartPicture());
      yard.append(g);
      return g;
    });
    const arrow = svg('g', { class: 'arrow' });
    yard.append(arrow);
    body.append(el('div.fit', {}, yard), el('div.under', {}, el('button.small', { type: 'button', onclick: () => {
      state.pieces = state.start; ctx.save(); arrow.replaceChildren(); draw();
    } }, 'Put everyone back')));
    ctx.goal('Slide the cats aside, then roll the acorn cart out on the right.');

    const spotOf = ([y, x]) => [x * 100, y * 100];
    const draw = () => {
      state.pieces.forEach((p, k) => { const [x, y] = spotOf(p); nodes[k].style.transform = `translate(${x}px,${y}px)`; });
      ctx.progress('');
    };
    let drag = null;
    const unit = () => yard.getScreenCTM().a * 100;
    nodes.forEach((g, k) => {
      g.addEventListener('pointerdown', (e) => {
        if (drag || state.over) return;
        e.preventDefault();
        g.setPointerCapture(e.pointerId);
        const [back, on] = room(state.pieces, k);
        drag = { k, back, on, x: e.clientX, y: e.clientY, by: 0 };
        g.classList.add('held');
      });
      g.addEventListener('pointermove', (e) => {
        if (drag?.k !== k) return;
        const down = state.pieces[k][3], d = (down ? e.clientY - drag.y : e.clientX - drag.x) / unit();
        drag.by = Math.max(-drag.back, Math.min(drag.on, d));
        const [x, y] = spotOf(state.pieces[k]);
        g.style.transform = `translate(${x + (down ? 0 : drag.by * 100)}px,${y + (down ? drag.by * 100 : 0)}px)`;
      });
      const drop = () => {
        if (drag?.k !== k) return;
        const { back, on } = drag;
        // A plain tap slides the piece when there is only one way to go.
        let by = Math.round(drag.by);
        if (Math.abs(drag.by) < 0.08) by = back && !on ? -back : on && !back ? on : 0;
        g.classList.remove('held');
        drag = null;
        if (by) { state.pieces = moved(state.pieces, k, by); state.moves++; arrow.replaceChildren(); ctx.sfx.mrrp(); ctx.save(); }
        else if (!back && !on) ctx.say('No room to slide there yet. Try another cat first.');
        else if (back && on) ctx.say('Drag this one whichever way you like.');
        draw();
        if (isOut(state.pieces)) {
          state.over = true;
          setTimeout(() => { nodes[0].style.transform = 'translate(760px,200px)'; }, 250);
          setTimeout(() => ctx.done(), 1000);
        }
      };
      g.addEventListener('pointerup', drop);
      g.addEventListener('pointercancel', drop);
    });
    draw();
    return { hint() {
      const path = solve(state.pieces);
      if (!path?.length) return false;
      const [k, by] = path[0], [y, x, n, d] = state.pieces[k];
      const cx = (x + (d ? 0.5 : n / 2)) * 100, cy = (y + (d ? n / 2 : 0.5)) * 100, s = Math.sign(by), turn = d ? (s > 0 ? 90 : -90) : s > 0 ? 0 : 180;
      arrow.replaceChildren(svg('path', { transform: `translate(${cx} ${cy}) rotate(${turn})`, d: 'M-50 -15 H12 V-40 L58 0 L12 40 V15 H-50 Z', fill: '#ffe14d', stroke: INK, 'stroke-width': 8, 'stroke-linejoin': 'round' }));
      ctx.say(`Slide this ${k ? 'cat' : 'cart'} the way the arrow points.`, false);
      return true;
    } };
  },
};
