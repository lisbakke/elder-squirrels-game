import { el } from '../util.js';

// Big on-screen keys, so the phone's own keyboard never covers the puzzle.
export function keyboard(onKey) {
  const keys = {};
  const rows = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'].map((row, i) => el('div.keys', {},
    [...row].map((c) => (keys[c] = el('button.key', { type: 'button', onclick: () => onKey(c) }, c))),
    i === 2 && el('button.key.wide', { type: 'button', 'aria-label': 'Erase', onclick: () => onKey('ERASE') }, 'Erase')));
  return { node: el('div.keyboard', {}, rows), keys };
}
