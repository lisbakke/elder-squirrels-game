// The dragons, their eggs, and what stands around Dragon Hollow. Everything faces +z.
import * as T from '../vendor/three.min.js';
import { Shape, ball, dome, cyl, cone, ring, pill, brick, toonWith } from './toon.js';
import { squirrel } from './models.js';

const INK = '#3b2622', PINK = '#f0958c', HALF = Math.PI / 2;

export function eyes(iris) {
  const s = new Shape();
  for (const side of [-1, 1]) s
    .add(ball(0.15, 14, 10), '#ffffff', [side * 0.23, 0.13, 0.36], [0.9, 1.15, 0.6])
    .add(ball(0.115, 12, 9), iris, [side * 0.215, 0.12, 0.415], [0.9, 1.15, 0.5])
    .add(ball(0.075, 10, 8), INK, [side * 0.21, 0.12, 0.455], [0.85, 1.25, 0.45])
    .add(ball(0.038, 8, 6), '#ffffff', [side * 0.21 + 0.035, 0.19, 0.482]);
  return s.mesh({ lined: false, shadow: false });
}

// A flat piece with some thickness, fanned out from its first corner at the origin.
export function slab(edge, thick) {
  const pos = [], nor = [], index = [], z = thick / 2;
  const face = (points, n) => { const at = pos.length / 3; for (const p of points) { pos.push(...p); nor.push(...n); } for (let i = 1; i < points.length - 1; i++) index.push(at, at + i, at + i + 1); };
  const loop = [[0, 0], ...edge.slice(0, -1)];
  face(loop.map(([x, y]) => [x, y, z]), [0, 0, 1]);
  face([loop[0], ...loop.slice(1).reverse()].map(([x, y]) => [x, y, -z]), [0, 0, -1]);
  loop.forEach(([x, y], i) => { const [u, v] = loop[(i + 1) % loop.length], d = Math.hypot(u - x, v - y); face([[x, y, z], [x, y, -z], [u, v, -z], [u, v, z]], [(v - y) / d, (x - u) / d, 0]); });
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute('normal', new T.BufferAttribute(new Float32Array(nor), 3));
  g.setIndex(index);
  return g;
}

// One wing, hinged at the shoulder: an arm along the top and three webbed fingers.
function wing(side, color, bone) {
  const s = new Shape();
  const edge = [[0.28, -0.24], [0.38, -0.08], [0.48, -0.05], [0.6, -0.16], [0.68, 0.02], [0.79, 0.07], [0.92, 0.04], [0.88, 0.24], [0.89, 0.44], [0.95, 0.66], [0.66, 0.61], [0.42, 0.5], [0.2, 0.3], [0, 0]];
  const web = slab(edge, 0.05);
  s.add(web, color, [0, 0, 0]);
  for (const [x, y, long, tilt] of [[0.44, 0.42, 1.02, -0.98], [0.44, 0.1, 0.86, -1.42], [0.28, 0.0, 0.56, -2.05]]) s.add(cyl(0.028, 0.036, long, 6), bone, [x, y, 0], 1, [0, 0, tilt]);
  s.add(ball(0.06, 8, 6), bone, [0.95, 0.67, 0]);
  const g = new T.Group(), m = s.mesh();
  if (side < 0) m.rotation.y = Math.PI;
  g.add(m);
  g.userData.side = side;
  return g;
}

const HORNS = {
  none: () => {},
  curved: (s, c) => { for (const k of [-1, 1]) s.add(cone(0.1, 0.32, 10), c, [k * 0.25, 0.47, -0.1], 1, [-0.45, 0, -k * 0.25]).add(cone(0.065, 0.24, 9), c, [k * 0.3, 0.62, -0.24], 1, [-1.1, 0, -k * 0.2]); },
  stubby: (s, c) => { for (const k of [-1, 1]) s.add(cone(0.11, 0.22, 10), c, [k * 0.22, 0.46, -0.02], 1, [-0.2, 0, -k * 0.3]); },
  tall: (s, c) => { for (const k of [-1, 1]) s.add(cone(0.09, 0.56, 10), c, [k * 0.24, 0.58, -0.12], 1, [-0.4, 0, -k * 0.35]); },
  one: (s, c) => { s.add(cone(0.1, 0.48, 10), c, [0, 0.58, 0.12], 1, [0.2, 0, 0]); for (let i = 0; i < 3; i++) s.add(ring(0.085 - i * 0.02, 0.014, Math.PI * 2, 12), '#ffffff', [0, 0.45 + i * 0.12, 0.09 + i * 0.024], 1, [HALF + 0.2, 0, 0]); },
  leafy: (s) => { for (const k of [-1, 1]) s.add(ball(0.17, 10, 7), '#8fce5f', [k * 0.2, 0.52, 0], [0.55, 1.35, 0.25], [0, 0, -k * 0.55]); },
};

export function dragon({ skin = '#e8563f', belly = '#ffe2a6', wings = '#ffb03b', spikes = wings, horns = 'curved', horn = '#fff0d2', iris = '#ffc93d', spots = null, extra = null, rider = null, stage = null } = {}) {
  const baby = stage === 0, young = stage === 1; // null is for the hosts, who were always big. Full-grown ones are in epic.js
  const root = new T.Group(), all = new T.Group();
  root.add(all);
  const body = new Shape()
    .add(ball(0.52), skin, [0, 0.62, 0], [1, 1.12, 1.05])
    .add(ball(0.42), belly, [0, 0.56, 0.18], [0.92, 1.12, 0.88]);
  for (const y of [0.34, 0.52, 0.7]) body.add(ring(0.36 - Math.abs(y - 0.52) * 0.35, 0.013, Math.PI * 0.62, 12), '#e9b978', [0, y, 0.205], [1, 1, 1], [HALF, 0, Math.PI * 0.19]);
  for (const k of [-1, 1]) {
    body.add(ball(0.21, 12, 9), skin, [k * 0.3, 0.17, 0.12], [0.95, 0.85, 1.4]).add(pill(0.1, 0.17), skin, [k * 0.42, 0.62, 0.32], 1, [-1.05, 0, k * 0.4]);
    for (const t of [-0.1, 0, 0.1]) body.add(cone(0.042, 0.12, 7), horn, [k * 0.3 + t, 0.1, 0.42], 1, [HALF, 0, 0]);
  }
  if (spots) for (const [x, y, z, r] of [[0.44, 0.8, -0.18, 0.1], [-0.42, 0.88, -0.2, 0.08], [0.5, 0.52, -0.1, 0.07], [-0.5, 0.6, -0.12, 0.1], [0.24, 0.98, -0.34, 0.09]]) body.add(ball(r, 9, 7), spots, [x, y, z]);
  for (let i = 0; i < 3; i++) body.add(cone(0.1, 0.24, 8), spikes, [0, 1.1 - i * 0.26, -0.42 - i * 0.12], [0.55, 1, 1], [-0.75 - i * 0.35, 0, 0]);
  all.add(body.mesh());

  const tail = new Shape();
  [[0, 0, 0, 0.26], [0.1, -0.03, -0.24, 0.2], [0.28, -0.03, -0.42, 0.16], [0.5, 0.03, -0.48, 0.125], [0.68, 0.15, -0.42, 0.1], [0.78, 0.31, -0.34, 0.08]].forEach(([x, y, z, r]) => tail.add(ball(r, 12, 9), skin, [x, y, z]));
  tail.add(cone(0.15, 0.34, 4), spikes, [0.83, 0.54, -0.3], [1, 1, 0.45], [0, 0, -0.15]).add(cone(0.08, 0.18, 7), spikes, [0.16, 0.2, -0.32], [0.55, 1, 1], [-0.7, 0, 0]).add(cone(0.07, 0.16, 7), spikes, [0.37, 0.16, -0.5], [0.55, 1, 1], [-0.7, 0, 0]);
  const tailGroup = tail.mesh();
  tailGroup.position.set(0, 0.28, -0.4);
  all.add(tailGroup);

  const head = new Shape()
    .add(ball(0.46), skin, [0, 0.06, 0], [1.08, 0.96, 0.95])
    .add(ball(0.29), skin, [0, -0.1, 0.36], [1.12, 0.78, 1])
    .add(ball(0.23), belly, [0, -0.19, 0.38], [1.12, 0.6, 1])
    .add(ring(0.14, 0.017, Math.PI * 0.8, 10), INK, [0, -0.08, 0.63], 1, [0.35, 0, Math.PI * 1.1]);
  for (const k of [-1, 1]) head
    .add(ball(0.034, 8, 6), INK, [k * 0.1, 0.0, 0.625])
    .add(ball(0.085, 10, 8), PINK, [k * 0.36, -0.1, 0.3], [0.8, 0.7, 0.8])
    .add(cone(0.13, 0.34, 4), wings, [k * 0.53, 0.14, -0.1], [0.5, 1, 0.8], [0, 0, -k * 1.15]);
  for (let i = 0; i < 2; i++) head.add(cone(0.09, 0.22, 8), spikes, [0, 0.5 - i * 0.2, -0.24 - i * 0.18], [0.55, 1, 1], [-0.6 - i * 0.5, 0, 0]);
  HORNS[horns](head, horn);
  if (extra === 'flower') { for (let i = 0; i < 5; i++) head.add(ball(0.075, 8, 6), '#ffffff', [0.3 + Math.cos(i * 1.257) * 0.09, 0.36 + Math.sin(i * 1.257) * 0.09, 0.2], [1, 1, 0.5]); head.add(ball(0.05, 8, 6), '#ffd75e', [0.3, 0.36, 0.25]); }
  if (extra === 'specs') { for (const k of [-1, 1]) head.add(ring(0.175, 0.02), '#d99a2b', [k * 0.225, 0.12, 0.46]); head.add(cyl(0.016, 0.016, 0.1, 6), '#d99a2b', [0, 0.14, 0.49], 1, [0, 0, HALF]); }
  if (extra === 'shell') head.add(dome(0.36), '#fff6e2', [0, 0.3, -0.04], [1.05, 0.8, 1.05]).add(ball(0.07, 8, 6), '#f4c9e0', [0.16, 0.52, 0.16]).add(ball(0.05, 8, 6), '#bfe8f2', [-0.14, 0.5, 0.18]);
  if (extra === 'sleuth') { // a detective's cap: brims front and back, flaps tied on top
    head.add(dome(0.4), '#b98246', [0, 0.3, -0.03], [1.04, 0.86, 1.04]).add(ring(0.405, 0.035, Math.PI * 2, 20), '#7a4e2a', [0, 0.33, -0.03], [1.03, 1.03, 1], [HALF, 0, 0]);
    for (const k of [-1, 1]) head.add(ball(0.3, 14, 8), '#a06c36', [0, 0.32, k > 0 ? 0.34 : -0.4], [0.95, 0.13, 0.75], [k * 0.22, 0, 0]).add(ball(0.17, 10, 8), '#a06c36', [k * 0.2, 0.6, -0.03], [1.05, 0.35, 0.8], [0, 0, -k * 0.5]).add(ball(0.075, 8, 6), '#e8484f', [k * 0.08, 0.7, -0.03], [1.15, 0.75, 0.6]);
  }
  if (extra === 'rook') { // the top of a castle tower, like the chess piece
    head.add(cyl(0.3, 0.34, 0.24, 16), '#fff6e2', [0, 0.52, -0.02]).add(cyl(0.38, 0.32, 0.1, 16), '#fff6e2', [0, 0.68, -0.02]).add(ring(0.335, 0.03, Math.PI * 2, 20), '#d9b98a', [0, 0.44, -0.02], 1, [HALF, 0, 0]);
    for (let i = 0; i < 6; i++) head.add(brick(0.17, 0.17, 0.12, 0.03), '#fff6e2', [Math.sin(i * 1.047) * 0.32, 0.8, -0.02 + Math.cos(i * 1.047) * 0.32], 1, [0, i * 1.047, 0]);
  }
  if (extra === 'crown') { head.add(cyl(0.24, 0.22, 0.13, 14), '#ffc935', [0, 0.52, 0.02]); for (let i = 0; i < 5; i++) head.add(cone(0.06, 0.17, 6), '#ffc935', [Math.cos(i * 1.257 + 0.3) * 0.2, 0.64, 0.02 + Math.sin(i * 1.257 + 0.3) * 0.2]); head.add(ball(0.045, 8, 6), '#e0637a', [0, 0.53, 0.25]); }
  const headGroup = head.mesh();
  headGroup.position.set(0, 1.3, 0.14);
  const eye = eyes(iris);
  headGroup.add(eye);
  all.add(headGroup);
  if (extra === 'scarf') all.add(new Shape().add(ring(0.31, 0.1), '#3f9fb5', [0, 1.0, 0.06], [1, 1.1, 1.1], [HALF, 0, 0]).add(brick(0.18, 0.4, 0.08, 0.03), '#3f9fb5', [0.24, 0.8, 0.5], 1, [-0.15, 0, 0.12]).mesh());

  if (extra === 'sleuth') all.add(new Shape().add(ring(0.2, 0.035, Math.PI * 2, 18), '#ffc935', [0.62, 0.86, 0.56]).add(cyl(0.18, 0.18, 0.02, 18), '#d6f4fb', [0.62, 0.86, 0.56], 1, [HALF, 0, 0]).add(cyl(0.035, 0.045, 0.34, 8), '#7a4e2a', [0.54, 0.54, 0.55], 1, [0, 0, -0.24]).mesh());

  const flaps = [-1, 1].map((k) => { const w = wing(k, wings, skin); w.position.set(k * 0.3, 0.9, -0.3); w.scale.setScalar(baby ? 0.72 : young ? 0.92 : 1.05); all.add(w); return w; });
  if (rider) {
    const who = squirrel(rider);
    who.scale.setScalar(0.62);
    who.position.set(0, 0.98, -0.42);
    headGroup.position.z += 0.16;
    all.add(who);
  }
  if (baby) { headGroup.scale.setScalar(1.18); headGroup.position.y = 1.22; root.scale.setScalar(0.55); }
  if (young) { headGroup.scale.setScalar(1.06); root.scale.setScalar(0.78); }
  root.userData = { head: headGroup, tail: tailGroup, eye, flaps, all, height: baby ? 1.15 : young ? 1.7 : 2.15, kind: 'dragon' };
  return root;
}

// ---------- the people of the hollow ----------

export const COATS = {
  sky: { name: 'Sky', skin: '#58b4e8', belly: '#fff3d6', wings: '#ff8fab' },
  ruby: { name: 'Ruby', skin: '#e8484f', belly: '#ffe2a6', wings: '#ffb03b' },
  jade: { name: 'Jade', skin: '#3fb58a', belly: '#f2f7c4', wings: '#ffd75e' },
  violet: { name: 'Violet', skin: '#9a6fdb', belly: '#ffe3f1', wings: '#5fd0d6' },
  gold: { name: 'Gold', skin: '#f5b731', belly: '#fff6da', wings: '#e8563f' },
  night: { name: 'Night', skin: '#4a4a78', belly: '#c9cff5', wings: '#8f7bf0' },
};
export const RIDER = { fur: '#d9803f', wear: { kind: 'scarf', color: '#3f9fb5' } };
export const mount = (coat) => dragon({ ...COATS[coat], iris: '#7ad06b', rider: RIDER });

export const cast = {
  ember: () => dragon({ skin: '#e8563f', belly: '#ffd98a', wings: '#ff9a2e', horns: 'curved', iris: '#ffd23d' }),
  moss: () => dragon({ skin: '#5fae58', belly: '#eef3bd', wings: '#c5df63', horns: 'leafy', iris: '#f0a53a', extra: 'flower', spots: '#8fce5f' }),
  opal: () => dragon({ skin: '#8f78dc', belly: '#fbe3f6', wings: '#f7a8cf', horns: 'tall', iris: '#5fd0d6', extra: 'specs' }),
  fable: () => dragon({ skin: '#2fa8a0', belly: '#fdeec4', wings: '#ffd75e', horns: 'stubby', iris: '#e58a3a', extra: 'sleuth' }),
  rook: () => dragon({ skin: '#4f7fd0', belly: '#f3ecff', wings: '#ff8f6b', horns: 'none', iris: '#ffc93d', extra: 'rook' }),
  hazel: () => squirrel({ fur: '#a9583a', brow: '#fff7ea', glasses: true, hat: 'bow', wear: { kind: 'shawl', color: '#9b6bb8', trim: '#f4d6ff' } }),
  walnut: () => squirrel({ fur: '#8f8b92', light: '#f3efea', brow: '#ffffff', whiskers: true, hat: 'cap', wear: { kind: 'vest', color: '#3f7f6b', trim: '#e85d4a' } }),
};

// Twenty-four little dragons, hatched in this order. The name is only a suggestion.
export const BABIES = [
  ['Pip', '#ff9d5c', '#fff0d2', '#ffd75e', 'stubby', 'shell'], ['Bubbles', '#6fc9e8', '#ffffff', '#b7ecf5', 'stubby', null], ['Blossom', '#f79ac0', '#fff0f6', '#ffffff', 'curved', 'flower'], ['Fern', '#74bf5c', '#f3f7c9', '#3f9a68', 'leafy', null],
  ['Storm', '#7b88a8', '#dfe6f5', '#ffe04f', 'tall', null], ['Mango', '#ffb02e', '#fff3cf', '#ff6f59', 'curved', null, '#ff8a3c'], ['Pebble', '#a9a3a0', '#ece6de', '#7f7a86', 'stubby', null, '#c9c2bb'], ['Berry', '#6a4fb8', '#e9defc', '#e85d9b', 'curved', null],
  ['Minty', '#8fe0c0', '#ffffff', '#5cc0b0', 'one', null], ['Cinder', '#43404f', '#ff9a5c', '#e8563f', 'tall', null], ['Sunny', '#ffd84a', '#fffbe0', '#ff9d2e', 'one', 'flower'], ['Coral', '#ff7d6b', '#ffe6d8', '#5fd0d6', 'curved', null],
  ['Frost', '#d9f1fa', '#ffffff', '#8cc8ee', 'tall', null], ['Toffee', '#a8683c', '#f7dcae', '#e0a35c', 'stubby', 'specs'], ['Kiwi', '#9ccf3f', '#fbfde0', '#7d5138', 'leafy', null, '#5f8f2f'], ['Lilac', '#c8a4f0', '#fff4ff', '#8f78dc', 'one', null],
  ['Sushi', '#ffffff', '#ffe3dc', '#ff7d6b', 'curved', null, '#ff9d5c'], ['Midnight', '#2f3a6b', '#aab6f0', '#5fd0ff', 'tall', null, '#ffe28a'], ['Peaches', '#ffc09a', '#fff4ea', '#ff8fab', 'stubby', 'flower'], ['Clover', '#2f8f5f', '#d8f5c8', '#b7dd4a', 'leafy', 'specs'],
  ['Domino', '#f5f1ea', '#ffffff', '#3b3644', 'curved', null, '#3b3644'], ['Flamingo', '#ff6fa8', '#ffe1ee', '#ffb0a4', 'tall', null], ['Galaxy', '#5a3f9e', '#f7c4ff', '#4fd6e8', 'one', null, '#ff9df0'], ['Majesty', '#f5b731', '#fff6da', '#9b4fd0', 'curved', 'crown'],
].map(([name, skin, belly, wings, horns, extra, spots]) => ({ name, look: { skin, belly, wings, horns, extra, spots } }));

export function egg(i, { cracked = false } = {}) {
  const { skin, wings, belly } = BABIES[i]?.look ?? { skin: '#ffc935', wings: '#fff0b8', belly: '#ffe28a' };
  const s = new Shape();
  if (cracked) {
    s.add(new T.SphereGeometry(0.72, 20, 8, 0, Math.PI * 2, HALF, HALF), belly, [0, 0.8, 0], [1, 1.05, 1]);
    for (let k = 0; k < 9; k++) s.add(cone(0.2, 0.3, 4), k % 2 ? skin : belly, [Math.cos(k * 0.698) * 0.64, 0.86, Math.sin(k * 0.698) * 0.64], [1, 1, 0.4], [0, HALF - k * 0.698, 0]);
    return s.mesh();
  }
  s.add(ball(0.72, 24, 18), belly, [0, 0.86, 0], [1, 1.22, 1]);
  for (let k = 0; k < 15; k++) {
    const up = -0.55 + (k % 5) * 0.36, a = k * 2.4, c = Math.cos(up);
    s.add(ball(0.13 + (k % 3) * 0.035, 9, 7), k % 2 ? skin : wings, [Math.cos(a) * c * 0.66, 0.86 + Math.sin(up) * 0.8, Math.sin(a) * c * 0.66], [1, 1.1, 1]);
  }
  return s.mesh();
}

// ---------- scenery ----------

export function nest(s, p) {
  s.at(p, 0, 1, () => {
    s.add(cyl(2.1, 2.5, 0.7, 20), '#9d93a8', [0, 0.35, 0]).add(cyl(1.75, 1.95, 0.45, 20), '#b9afc4', [0, 0.85, 0]);
    for (let i = 0; i < 26; i++) {
      const a = i * 0.2417, k = 1.12 + (i % 3) * 0.12;
      s.add(cyl(0.06, 0.08, 1.15, 6), ['#a8743f', '#c08a4f', '#8a5a3c'][i % 3], [Math.cos(a) * k, 1.2 + (i % 4) * 0.12, Math.sin(a) * k], 1, [HALF + ((i % 5) - 2) * 0.09, 0, -a + ((i % 2) - 0.5) * 0.3]);
    }
    s.add(ball(1.05, 16, 8), '#f0cf7a', [0, 1.1, 0], [1, 0.25, 1]);
    // Two standing stones and an arch of crystal keep watch over it.
    for (const k of [-1, 1]) s.add(brick(0.7, 3, 0.7, 0.16), '#8d84a0', [k * 2.35, 1.5, -0.9], 1, [0, k * 0.3, -k * 0.06]).add(cone(0.3, 0.75, 6), '#ffb03b', [k * 2.3, 3.35, -0.9]).add(brick(0.34, 0.5, 0.08, 0.03), '#ffe28a', [k * 2.33, 1.9, -0.52]);
  });
}
export function crystals(s, p, size, colors) {
  s.at(p, p[0], size, () => [[0, 0, 0.42, 2.3, 0, 0], [0.55, 0.15, 0.3, 1.5, 0.1, -0.35], [-0.55, 0.1, 0.32, 1.7, 0, 0.32], [0.15, 0.55, 0.26, 1.1, 0.4, -0.05], [-0.3, -0.45, 0.28, 1.35, -0.3, 0.15]].forEach(([x, z, r, h, rx, rz], i) => s
    .add(cyl(r, r * 0.82, h, 6), colors[i % colors.length], [x, h / 2 - 0.1, z], 1, [rx, 0, rz])
    .add(cone(r, r * 1.5, 6), colors[(i + 1) % colors.length], [x - Math.sin(rz) * h * 0.5 - rz * r * 0.6, h * 0.5 - 0.1 + Math.cos(rz) * Math.cos(rx) * h * 0.5 + r * 0.72, z + Math.sin(rx) * (h * 0.5 + r * 0.7)], 1, [rx, 0, rz])));
}
export function cave(s, p, turn) {
  s.at(p, turn, 1, () => {
    s.add(ball(2.1, 16, 11), '#8d84a0', [0, 0.7, -0.5], [1.15, 1.1, 0.95]).add(ball(1.2, 12, 9), '#9d93a8', [-1.7, 0.4, 0]).add(ball(1.1, 12, 9), '#7f7694', [1.7, 0.4, 0.1])
      .add(ball(1.02, 16, 11), '#3c3350', [0, 0.85, 1.02], [1, 1.12, 0.5]).add(ring(1.05, 0.2, Math.PI, 12), '#b9afc4', [0, 0.95, 1.32], [1, 1.1, 1]);
    for (const k of [-1, 1]) s.add(cyl(0.2, 0.26, 1, 8), '#b9afc4', [k * 1.05, 0.45, 1.32]);
  });
  crystals(s, [p[0] + 1.9, 0, p[2] + 1.5], 0.5, ['#7fe3e8', '#b9f3f2']);
  crystals(s, [p[0] - 1.2, 1.9, p[2] - 0.4], 0.6, ['#d59bf2', '#f3cbff']);
}
export function castle(s, p, turn) {
  const wall = '#e9dccb', roof = '#7a5cc0';
  s.at(p, turn, 1, () => {
    s.add(brick(2.6, 2.3, 1.7, 0.1), wall, [0, 1.15, 0]).add(brick(0.95, 1.4, 0.2, 0.07), '#8a5a3c', [0, 0.7, 0.85]).add(ring(0.5, 0.1, Math.PI, 12), '#cbb9a6', [0, 1.35, 0.9]);
    for (let i = 0; i < 5; i++) s.add(brick(0.34, 0.36, 0.34, 0.05), wall, [-1.05 + i * 0.52, 2.45, 0.7]);
    for (const [x, z, h, r] of [[-1.5, 0.3, 3.2, 0.62], [1.5, 0.3, 3.2, 0.62], [0.2, -0.7, 4.6, 0.72]]) {
      s.add(cyl(r, r * 1.08, h, 14), wall, [x, h / 2, z]).add(cone(r * 1.4, 1.3, 14), roof, [x, h + 0.6, z]).add(cyl(0.03, 0.03, 0.6, 5), '#6d432d', [x, h + 1.45, z]).add(brick(0.42, 0.24, 0.04, 0.015), '#ffb03b', [x + 0.22, h + 1.62, z]);
      s.add(cyl(0.17, 0.17, 0.1, 12), '#ffe79a', [x, h * 0.72, z + r], 1, [HALF, 0, 0]);
    }
  });
}
export function hoard(s, p, turn) {
  s.at(p, turn, 1, () => {
    s.add(ball(1.5, 18, 10), '#f5b731', [0, 0, 0], [1.1, 0.62, 0.9]).add(ball(0.9, 14, 9), '#ffc935', [0.8, 0, 0.6], [1.1, 0.5, 0.9]);
    for (let i = 0; i < 34; i++) {
      const a = i * 2.4, k = Math.sqrt(i / 34), h = 0.92 * Math.sqrt(1 - k * k * 0.96);
      s.add(cyl(0.15, 0.15, 0.05, 10), i % 3 ? '#ffe07a' : '#ffc935', [Math.cos(a) * k * 1.62, h + 0.02, Math.sin(a) * k * 1.35], 1, [(i % 5) * 0.2 - 0.3, 0, (i % 4) * 0.2 - 0.3]);
    }
    const gem = (x, y, z, c) => s.add(cone(0.17, 0.18, 6), c, [x, y, z], 1, [Math.PI, 0, 0]).add(cyl(0.11, 0.17, 0.08, 6), c, [x, y + 0.13, z]);
    gem(0.55, 0.92, 0.62, '#e0637a'); gem(-0.65, 0.86, 0.6, '#5fd0a6'); gem(0, 1.1, 0.2, '#7fb8f0'); gem(1.25, 0.6, 0.85, '#b58be0');
    s.at([-1.2, 0.2, 0.75], 0.4, 1, () => s.add(brick(0.95, 0.55, 0.62, 0.07), '#8a5a3c', [0, 0.28, 0]).add(cyl(0.31, 0.31, 0.95, 14), '#a5703f', [0, 0.72, -0.2], [1, 1, 1], [0, 0, HALF]).add(brick(0.8, 0.12, 0.46, 0.04), '#ffc935', [0, 0.57, 0.02]).add(brick(0.16, 0.2, 0.05, 0.02), '#ffc935', [0, 0.4, 0.32]));
    s.add(cyl(0.2, 0.06, 0.28, 12), '#ffd75e', [0.2, 1.45, -0.35]).add(cyl(0.05, 0.05, 0.2, 8), '#ffd75e', [0.2, 1.25, -0.35]);
  });
}
// A corner of a giant chessboard, with a few pieces left standing on it.
export function chessmen(s, p, turn) {
  const pale = '#fff6e2', dark = '#6b4fc0';
  const foot = (x, z, c) => s.add(cyl(0.2, 0.25, 0.12, 14), c, [x, 0.24, z]).add(cyl(0.09, 0.17, 0.4, 12), c, [x, 0.48, z]);
  s.at(p, turn, 1, () => {
    for (let i = 0; i < 9; i++) s.add(brick(0.6, 0.18, 0.6, 0.04), i % 2 ? pale : '#a78fe0', [(i % 3) * 0.6 - 0.6, 0.09, Math.floor(i / 3) * 0.6 - 0.6]);
    foot(0.6, 0.6, pale); s.add(ball(0.17, 12, 9), pale, [0.6, 0.78, 0.6]);
    foot(-0.6, 0, pale); s.add(cyl(0.22, 0.16, 0.2, 12), pale, [-0.6, 0.75, 0]); for (let i = 0; i < 4; i++) s.add(brick(0.12, 0.12, 0.1, 0.02), pale, [-0.6 + Math.sin(i * HALF) * 0.16, 0.9, Math.cos(i * HALF) * 0.16], 1, [0, i * HALF, 0]);
    foot(0, -0.6, dark); s.add(cyl(0.21, 0.11, 0.4, 12), dark, [0, 0.82, -0.6]).add(brick(0.09, 0.3, 0.08, 0.02), '#ffc935', [0, 1.18, -0.6]).add(brick(0.24, 0.09, 0.08, 0.02), '#ffc935', [0, 1.2, -0.6]);
  });
}
export function lavaPool(s, p, r) {
  s.at(p, 0, 1, () => {
    for (let i = 0; i < 16; i++) { const t = (i / 16) * Math.PI * 2; s.add(ball(0.55, 9, 7), ['#5b4a5e', '#6d5a6e', '#4a3c50'][i % 3], [Math.cos(t) * r, 0.14, Math.sin(t) * r], [1.15, 0.8 + (i % 4) * 0.12, 0.95], [0, -t, 0]); }
    s.add(cyl(0.7, 0.8, 0.3, 9), '#5b4a5e', [0.9, 0.2, -0.8]).add(cyl(0.4, 0.5, 0.26, 9), '#6d5a6e', [-1.1, 0.18, 0.5]);
  });
}
export function arch(s, p) {
  s.at(p, 0, 1, () => {
    s.add(ring(1.15, 0.28, Math.PI, 14), '#9d93a8', [0, 1.2, 0]);
    for (const k of [-1, 1]) s.add(cyl(0.3, 0.38, 1.4, 9), '#8d84a0', [k * 1.15, 0.6, 0]).add(cone(0.16, 0.5, 8), '#fff0d2', [k * 0.75, 2.35, 0], 1, [0, 0, -k * 0.5]);
    s.add(brick(0.7, 0.42, 0.14, 0.05), '#ffc935', [0, 2.35, 0.26]);
  });
}
export function volcano(s, p) {
  s.at(p, 0, 1, () => {
    s.add(cyl(2.6, 9.5, 11, 18), '#7a6485', [0, 5, 0]).add(cyl(2.5, 2.9, 1.1, 18), '#ff8a3c', [0, 10.2, 0]).add(ball(2.3, 14, 8), '#ffd75e', [0, 10.7, 0], [1, 0.3, 1]);
    for (const [a, y, l] of [[0.2, 8.5, 3], [-0.6, 7.6, 4.6], [0.85, 8.4, 3]]) s.add(pill(0.42, l), '#ff8a3c', [Math.sin(a) * (3.6 + (9 - y) * 0.6), y, Math.cos(a) * (3.6 + (9 - y) * 0.6)], 1, [-0.56, a, 0]);
  });
}
export const lavaMaterial = () => toonWith({ color: '#ff8a3c', emissive: '#d4441c', emissiveIntensity: 0.55 });
