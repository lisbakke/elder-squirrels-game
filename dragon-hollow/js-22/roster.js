// Every dragon there is. A dragon's place in this list is its key in her saves, so only ever add to the END.
// This file knows nothing about drawing: `look` feeds dragon.js (small) and epic.js (full grown).
//   rarity   0 Common, 1 Rare, 2 Epic, 3 Legendary (what that costs is in eggs.js)
//   element  what drifts around it once it is full grown (see ELEMENTS in epic.js)
//   sculpt   only for those with a body of their own: which one in legends.js
//   quest    Legendary only, and optional: { game id: how many perfect games }, see eggs.js
export const BABIES = [
  // name (only a suggestion), rarity, element, skin, belly, wings, horns, extra, spots
  ['Pip', 0, 'fire', '#ff9d5c', '#fff0d2', '#ffd75e', 'stubby', 'shell'],
  ['Bubbles', 0, 'water', '#6fc9e8', '#ffffff', '#b7ecf5', 'stubby', null],
  ['Blossom', 0, 'petal', '#f79ac0', '#fff0f6', '#ffffff', 'curved', 'flower'],
  ['Fern', 0, 'leaf', '#74bf5c', '#f3f7c9', '#3f9a68', 'leafy', null],
  ['Storm', 0, 'storm', '#7b88a8', '#dfe6f5', '#ffe04f', 'tall', null],
  ['Mango', 0, 'fire', '#ffb02e', '#fff3cf', '#ff6f59', 'curved', null, '#ff8a3c'],
  ['Pebble', 0, 'stone', '#a9a3a0', '#ece6de', '#7f7a86', 'stubby', null, '#c9c2bb'],
  ['Berry', 0, 'star', '#6a4fb8', '#e9defc', '#e85d9b', 'curved', null],
  ['Minty', 0, 'water', '#8fe0c0', '#ffffff', '#5cc0b0', 'one', null],
  ['Cinder', 0, 'fire', '#43404f', '#ff9a5c', '#e8563f', 'tall', null],
  ['Sunny', 0, 'gold', '#ffd84a', '#fffbe0', '#ff9d2e', 'one', 'flower'],
  ['Coral', 0, 'water', '#ff7d6b', '#ffe6d8', '#5fd0d6', 'curved', null],
  ['Frost', 1, 'frost', '#d9f1fa', '#ffffff', '#8cc8ee', 'tall', null],
  ['Toffee', 0, 'gold', '#a8683c', '#f7dcae', '#e0a35c', 'stubby', 'specs'],
  ['Kiwi', 0, 'leaf', '#9ccf3f', '#fbfde0', '#7d5138', 'leafy', null, '#5f8f2f'],
  ['Lilac', 1, 'star', '#c8a4f0', '#fff4ff', '#8f78dc', 'one', null],
  ['Sushi', 0, 'petal', '#ffffff', '#ffe3dc', '#ff7d6b', 'curved', null, '#ff9d5c'],
  ['Midnight', 1, 'star', '#2f3a6b', '#aab6f0', '#5fd0ff', 'tall', null, '#ffe28a'],
  ['Peaches', 0, 'petal', '#ffc09a', '#fff4ea', '#ff8fab', 'stubby', 'flower'],
  ['Clover', 0, 'leaf', '#2f8f5f', '#d8f5c8', '#b7dd4a', 'leafy', 'specs'],
  ['Domino', 1, 'stone', '#f5f1ea', '#ffffff', '#3b3644', 'curved', null, '#3b3644'],
  ['Flamingo', 1, 'petal', '#ff6fa8', '#ffe1ee', '#ffb0a4', 'tall', null],
  ['Galaxy', 1, 'star', '#5a3f9e', '#f7c4ff', '#4fd6e8', 'one', null, '#ff9df0'],
  ['Majesty', 2, 'gold', '#f5b731', '#fff6da', '#9b4fd0', 'curved', 'crown'],
  ['Solstice', 3, 'fire', '#ffc23a', '#fffaf0', '#f0531f', 'curved', null, null, 0],
  ['Nocturne', 3, 'star', '#4b3fc0', '#e6d4ff', '#7fe8f5', 'none', null, null, 1],
  ['Evermist', 3, 'frost', '#e4f6ff', '#ffffff', '#5cb8f2', 'none', null, null, 2],
  ['Oldwood', 3, 'petal', '#2f9f7e', '#f3e8b8', '#ff9cc6', 'none', null, null, 3],
  ['Tempest', 3, 'storm', '#33264f', '#8a5ae0', '#f0653f', 'none', null, null, 4],
  ['Folio', 3, 'page', '#a8405f', '#fff3d6', '#3f63b8', 'none', 'specs', null, 5, { word: 4, hoards: 4, trail: 2 }],
].map(([name, rarity, element, skin, belly, wings, horns, extra, spots, sculpt, quest]) => ({ name, rarity, element, sculpt, quest, look: { skin, belly, wings, horns, extra, spots } }));
