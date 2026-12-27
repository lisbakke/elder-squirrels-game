import { el } from '../util.js';

export const PEOPLE = { hazel: 'Hazel', walnut: 'Walnut', maple: 'Maple', yuzu: 'Yuzu', mochi: 'Mochi', clover: 'Clover', biscuit: 'Biscuit', gravy: 'Gravy', dumpling: 'Dumpling' };

// Every trial opens with a short scene, so nobody needs to know the rules beforehand.
export function opening(ctx, picture, lines, button, then) {
  ctx.goal(lines[0]);
  ctx.body.replaceChildren(el('div.scene', {}, el('img', { src: ctx.art[picture], alt: '' }), lines.slice(1).map((t) => el('p', {}, t)),
    el('button.big', { type: 'button', onclick: then }, button)));
}
export const face = (ctx, art, name) => [el('img', { src: ctx.art[art], alt: '' }), el('span', {}, name)];
