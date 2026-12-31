// What the locked places look like, shut and open, and who keeps them.
// A place is a group with `settle(k)`: 0 is locked, 1 is open, and anything between is on its way.
import * as T from '../vendor/three.min.js';
import { Shape, ball, dome, cyl, cone, ring, pill, brick, toonWith } from './toon.js';
import { eyes, dragon } from './dragon.js';

const HALF = Math.PI / 2, GOLD = '#ffc935', INK = '#3b2622';
const smooth = (k) => k * k * (3 - 2 * k);

// The mark of whoever locked them: a spiral with a dot beneath it, facing +z.
export function mark(s, p, size, color, turn = [0, 0, 0]) {
  const q = new T.Quaternion().setFromEuler(new T.Euler(...turn));
  const put = (x, y, r) => { const v = new T.Vector3(x * size, y * size, 0).applyQuaternion(q); s.add(ball(r * size, 8, 6), color, [p[0] + v.x, p[1] + v.y, p[2] + v.z]); };
  for (let i = 0; i < 26; i++) { const t = i / 25, a = Math.PI * 0.5 + 0.2 - t * Math.PI * 3.3, r = 0.1 + (1 - t) * 0.42; put(-Math.cos(a) * r, 0.3 + Math.sin(a) * r, 0.085); }
  put(0, -0.5, 0.12);
}

// Inky, who has eight arms and needs them all.
export function inky() {
  const skin = '#e0709a', pale = '#ffd3df', root = new T.Group(), arms = new Shape(), head = new Shape();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.39, c = Math.cos(a), z = Math.sin(a);
    [[0.3, 0.16, 0.17], [0.48, 0.11, 0.15], [0.64, 0.1, 0.12], [0.76, 0.17, 0.09], [0.8, 0.28, 0.07]].forEach(([r, y, k], j) => { arms.add(ball(k, 10, 8), skin, [c * r, y, z * r]); if (j === 3 || j === 4) arms.add(ball(k * 0.5, 7, 5), pale, [c * (r - 0.05), y + 0.05, z * (r - 0.05)]); });
  }
  arms.add(ball(0.36), skin, [0, 0.3, 0], [1, 0.8, 1]);
  // One arm always has a book in it.
  arms.add(pill(0.08, 0.36), skin, [0.5, 0.45, 0.28], 1, [0.3, 0, -0.9]).add(brick(0.34, 0.42, 0.1, 0.03), '#3f63b8', [0.74, 0.72, 0.36], 1, [0, -0.35, -0.15]).add(brick(0.28, 0.38, 0.12, 0.02), '#fff6e2', [0.755, 0.72, 0.36], 1, [0, -0.35, -0.15]);
  root.add(arms.mesh());
  head.add(ball(0.47, 20, 15), skin, [0, 0.3, -0.04], [1, 1.18, 0.98]).add(ball(0.1, 8, 6), pale, [0.2, 0.7, 0.14], [1, 0.8, 0.6]).add(ball(0.07, 8, 6), pale, [0.03, 0.78, 0.13], [1, 0.8, 0.6]).add(ball(0.06, 8, 6), pale, [-0.22, 0.68, 0.17], [1, 0.8, 0.6]);
  head.add(ring(0.1, 0.017, Math.PI * 0.8, 10), INK, [0, -0.02, 0.43], 1, [0.2, 0, Math.PI * 1.1]);
  for (const k of [-1, 1]) head.add(ring(0.175, 0.02), GOLD, [k * 0.225, 0.15, 0.47]).add(ball(0.075, 8, 6), '#f0958c', [k * 0.34, -0.02, 0.32], [0.8, 0.6, 0.6]);
  head.add(cyl(0.016, 0.016, 0.1, 6), GOLD, [0, 0.16, 0.5], 1, [0, 0, HALF]);
  const h = head.mesh(), eye = eyes('#5fb8d6');
  h.position.set(0, 0.62, 0.02);
  h.add(eye);
  root.add(h);
  root.userData = { head: h, eye, height: 1.7, kind: 'octopus' };
  return root;
}

function library() {
  const g = new T.Group(), rim = new Shape(), up = new T.Group(), s = new Shape();
  for (let i = 0; i < 15; i++) { const t = (i / 15) * Math.PI * 2; rim.add(ball(0.42, 9, 7), ['#9d93a8', '#b9afc4', '#8d84a0'][i % 3], [Math.cos(t) * 2.35, 0.1, Math.sin(t) * 2.2], [1.15, 0.75 + (i % 4) * 0.1, 0.95], [0, -t, 0]); }
  for (const [x, z] of [[2.2, 1.1], [-2.3, 0.9], [1.6, -1.7]]) for (let i = 0; i < 3; i++) rim.add(cyl(0.035, 0.045, 0.9 + i * 0.2, 5), '#5f9f58', [x + i * 0.13 - 0.1, 0.5, z + (i % 2) * 0.1], 1, [0, 0, (i - 1) * 0.1]).add(pill(0.075, 0.18), '#8a5a3c', [x + i * 0.13 - 0.1 - (i - 1) * 0.1, 0.95 + i * 0.1, z + (i % 2) * 0.1]);
  g.add(rim.mesh());
  const water = new T.Mesh(new T.CircleGeometry(2.25, 34), toonWith({ color: '#56b7dc', transparent: true, opacity: 0.86 }));
  water.rotation.x = -HALF;
  water.position.y = 0.17;
  g.add(water);

  // Steps, pillars and a round roof, with books for walls.
  const stone = '#efe6d2', roof = '#3f8fa8';
  s.add(cyl(1.62, 1.75, 0.3, 24), '#cfc3b2', [0, 0.25, 0]).add(cyl(1.4, 1.5, 0.22, 24), stone, [0, 0.5, 0]);
  s.add(cyl(0.92, 0.92, 1.7, 20), '#7a4e3a', [0, 1.45, -0.12]);
  const spines = ['#e8563f', '#3f63b8', '#ffc935', '#4f9f6f', '#9b6bb8', '#f0e2c4', '#e0709a'];
  for (let row = 0; row < 3; row++) for (let i = 0; i < 17; i++) { const a = -0.25 + (i / 16) * (Math.PI + 0.5), tall = 0.34 + ((i * 7 + row * 3) % 4) * 0.035; if (row < 2 && Math.abs(a - HALF) < 0.4) continue; s.add(brick(0.15, tall, 0.12, 0.02), spines[(i * 3 + row * 2) % 7], [Math.cos(a) * 0.95, 0.72 + row * 0.5 + tall / 2, -0.12 + Math.sin(a) * 0.95], 1, [0, HALF - a, 0]); }
  s.add(brick(0.66, 1.08, 0.12, 0.05), '#2f4f6b', [0, 1.14, 0.84]).add(ball(0.05, 8, 6), GOLD, [0.2, 1.1, 0.93]);
  for (const a of [0.35, 1.02, 2.12, 2.79, 3.9, 5.5]) s.add(cyl(0.12, 0.14, 1.85, 10), stone, [Math.cos(a) * 1.28, 1.5, Math.sin(a) * 1.28]).add(cyl(0.2, 0.16, 0.12, 10), '#cfc3b2', [Math.cos(a) * 1.28, 2.45, Math.sin(a) * 1.28]);
  s.add(cyl(1.55, 1.5, 0.22, 24), stone, [0, 2.6, 0]).add(dome(1.36, 24), roof, [0, 2.7, 0], [1, 0.82, 1]);
  for (let i = 0; i < 8; i++) s.add(ring(1.37, 0.035, HALF, 12), '#8fd3df', [0, 2.7, 0], [1, 0.82, 1], [0, i * 0.785, 0]);
  s.add(cyl(0.2, 0.26, 0.2, 12), GOLD, [0, 3.88, 0]).add(ball(0.17, 12, 9), GOLD, [0, 4.08, 0]);
  mark(s, [0, 3.36, 1.24], 0.42, GOLD, [-0.62, 0, 0]);
  // What the bottom of a pond leaves behind.
  for (const [x, y, z, r] of [[0.9, 3.4, 0.8, 0.16], [-1.1, 3.2, 0.6, 0.2], [-1.45, 2.7, 0.35, 0.15], [1.2, 2.72, 0.9, 0.13]]) s.add(ball(r, 9, 7), '#5fae78', [x, y, z], [1.2, 0.5, 1.1]);
  s.add(cone(0.14, 0.12, 5), '#ff8f6b', [-0.62, 3.58, 0.88], 1, [0.8, 0, 0]);
  up.add(s.mesh());
  const who = inky();
  who.position.set(-0.98, 0.58, 1.02);
  who.scale.setScalar(0.92);
  who.rotation.y = -0.1;
  up.add(who);
  g.add(up);
  const bubbles = Array.from({ length: 7 }, (_, i) => { const m = new T.Mesh(ball(0.1 + (i % 3) * 0.04, 8, 6), new T.MeshBasicMaterial({ color: '#e6fbff', transparent: true, opacity: 0.7, depthWrite: false })); m.userData = { a: i * 2.4, r: 1.65 + (i % 3) * 0.17, t: i / 7 }; g.add(m); return m; });
  let open = 0;
  g.userData = {
    head: who.userData.head, eye: who.userData.eye, kind: 'place', height: 2, reach: 2.6,
    settle(k) { open = k; up.position.y = -2.95 * (1 - smooth(k)); who.visible = k > 0.3; g.userData.height = 1.5 + 2.9 * smooth(k); },
    // Something under there is still breathing. While it rises, the whole pond boils.
    tick(t, busy = false) { up.rotation.z = busy ? Math.sin(t * 23) * 0.012 : 0; for (const b of bubbles) { const { a, r, t: from } = b.userData, k = (t * (busy ? 1.6 : 0.3) + from) % 1; b.position.set(Math.cos(a) * r, 0.2 + k * (busy ? 1.1 : 0.4), Math.sin(a) * r); b.scale.setScalar(Math.max(0.01, Math.sin(k * Math.PI)) * (busy ? 1.7 : open ? 0.7 : 1)); } },
  };
  g.userData.settle(0);
  return g;
}

// Flint is a dragon made of stone, or a stone that has been a dragon for a very long time.
export const flint = () => { const g = dragon({ skin: '#8f8aa3', belly: '#bdb7cc', wings: '#6f688a', spikes: '#5fae78', horns: 'tall', horn: '#d9d3e6', iris: '#5fe0ea', spots: '#6fae6a' }); g.userData.kind = 'dragon'; return g; };

function vault() {
  const g = new T.Group(), s = new Shape(), rock = ['#5f587a', '#6d6589', '#544d6e'];
  // A hill of dark rock, with a doorway in it far too big for anybody.
  [[0, 0.9, -1.9, 2.3, 1.15], [-2.1, 0.6, -0.8, 1.35, 1.1], [2.1, 0.6, -0.8, 1.4, 1.05], [-0.8, 2.6, -1.1, 1.2, 0.9], [0.9, 2.5, -1.2, 1.25, 0.95], [-2.7, 0.2, 0, 0.75, 0.9], [2.7, 0.2, 0, 0.7, 0.9]].forEach(([x, y, z, r, k], i) => s.add(ball(r, 9, 7), rock[i % 3], [x, y, z], [1, k, 0.9], [0, i, 0]));
  const frame = '#a9a1c4';
  for (const k of [-1, 1]) s.add(brick(0.62, 2.1, 0.8, 0.1), frame, [k * 1.45, 1, 0.5]).add(brick(0.8, 0.3, 0.95, 0.08), '#c4bdd9', [k * 1.45, 0.15, 0.52]);
  s.add(ring(1.45, 0.3, Math.PI, 18), frame, [0, 2, 0.5], [1, 1, 1.2]);
  s.add(cyl(1.5, 1.7, 0.16, 20), '#8f87ac', [0, 0.06, 1.2]);
  for (const [x, z, h] of [[-2.35, 0.9, 0.9], [2.4, 0.9, 1.1], [2.75, 0.35, 0.7]]) s.add(cyl(0.16, 0.13, h, 6), '#5fe0ea', [x, h / 2, z], 1, [0, 0, x * 0.05]).add(cone(0.16, 0.3, 6), '#c9fbff', [x - x * 0.05 * h * 0.5, h + 0.13, z], 1, [0, 0, x * 0.05]);
  g.add(s.mesh());
  const glow = new T.Mesh(new T.CircleGeometry(1.32, 30), new T.MeshBasicMaterial({ color: '#35d3e6' }));
  glow.position.set(0, 1.75, 0.42); glow.scale.set(1, 1.35, 1);
  g.add(glow);
  // The slab, carved all over, goes down into the ground.
  const d = new Shape();
  d.add(cyl(1.3, 1.3, 0.3, 26), '#7d7597', [0, 2, 0.56], 1, [HALF, 0, 0]).add(brick(2.6, 2.05, 0.3, 0.05), '#7d7597', [0, 1.02, 0.56]);
  mark(d, [0, 1.75, 0.73], 1.15, GOLD);
  for (let i = 0; i < 9; i++) for (const k of [-1, 1]) if (i % 3 !== 1) d.add(brick(0.05, 0.2, 0.05, 0.01), '#5fe0ea', [k * (0.92 + (i % 2) * 0.13), 0.35 + i * 0.24, 0.72], 1, [0, 0, ((i * 7) % 5 - 2) * 0.35]);
  const slab = d.mesh();
  g.add(slab);
  const lamps = Array.from({ length: 5 }, (_, i) => { const a = Math.PI * (0.94 - i * 0.22), m = new T.Mesh(ball(0.17, 12, 9), new T.MeshBasicMaterial({ color: '#3a3352' })); m.position.set(Math.cos(a) * 1.47, 2 + Math.sin(a) * 1.47, 0.93); g.add(m); return m; });
  const who = flint();
  who.position.set(0.1, 0.12, 1.35);
  who.scale.setScalar(0.95);
  g.add(who);
  g.userData = {
    head: who.userData.head, eye: who.userData.eye, tail: who.userData.tail, kind: 'place', height: 3.6, reach: 2.3,
    settle(k) { slab.position.y = -3.7 * smooth(k); slab.visible = k < 1; glow.visible = k > 0; who.visible = k > 0.55; },
    light(done) { lamps.forEach((m, i) => m.material.color.set(done[i] ? '#8ff6ff' : '#3a3352')); },
    tick(t, busy = false) { slab.position.x = busy ? Math.sin(t * 40) * 0.03 : 0; glow.material.color.setHSL(0.52, 0.78, 0.55 + Math.sin(t * 1.3) * 0.06); who.userData.flaps.forEach((w) => { w.rotation.z = w.userData.side * (0.1 + Math.sin(t * 1.2) * 0.07); w.rotation.y = w.userData.side * 0.25; }); },
  };
  g.userData.settle(0);
  return g;
}

// Cirrus, a whale as light as the clouds it eats.
export function cirrus() {
  const skin = '#8fc7ee', pale = '#f4fbff', root = new T.Group(), body = new Shape(), head = new T.Group(), tail = new Shape();
  body.add(ball(0.85, 22, 15), skin, [0, 0.85, 0], [1.02, 0.86, 1.2]).add(ball(0.78, 20, 13), pale, [0, 0.68, 0.14], [1, 0.8, 1.17]);
  for (let i = -2; i < 3; i++) body.add(ball(0.05, 6, 5), '#c4dcec', [i * 0.2, 0.42 + Math.abs(i) * 0.05, 1 - Math.abs(i) * 0.07], [0.35, 2.2, 0.35], [0.45, 0, 0]);
  for (const k of [-1, 1]) body.add(ball(0.36, 12, 8), skin, [k * 0.98, 0.5, 0.15], [1.05, 0.26, 0.6], [0, k * 0.3, -k * 0.45]).add(ball(0.09, 9, 7), '#ffb3c4', [k * 0.62, 0.75, 0.8], [1, 0.7, 0.6]);
  // It wears a cloud for a hat, and trails some more.
  for (const [x, y, z, r] of [[0, 1.62, -0.1, 0.34], [0.34, 1.55, -0.12, 0.25], [-0.34, 1.54, -0.08, 0.26], [0.13, 1.82, -0.12, 0.24], [0.9, 0.2, -0.3, 0.26], [-0.85, 0.16, -0.2, 0.3], [0.2, 0.08, 0.2, 0.33], [-0.35, 0.05, 0.25, 0.27], [0.62, 0.08, 0.15, 0.24]]) body.add(ball(r, 12, 9), '#ffffff', [x, y, z]);
  root.add(body.mesh());
  const face = new Shape().add(ring(0.24, 0.022, Math.PI * 0.75, 12), INK, [0, -0.1, 0.13], 1, [0.1, 0, Math.PI * 1.125]);
  head.position.set(0, 0.93, 0.9);
  const eye = eyes('#4a6fc0');
  eye.position.set(0, 0.02, -0.33); eye.scale.set(1.75, 1.05, 1);
  head.add(face.mesh({ lined: false }), eye);
  root.add(head);
  tail.add(ball(0.3, 12, 9), skin, [0, 0, 0], [0.9, 0.8, 1.5]).add(ball(0.2, 10, 8), skin, [0, 0.28, -0.35], [0.8, 1.2, 1]);
  for (const k of [-1, 1]) tail.add(ball(0.3, 12, 8), skin, [k * 0.28, 0.58, -0.42], [1.15, 0.28, 0.65], [0.3, 0, k * 0.4]);
  const t = tail.mesh();
  t.position.set(0, 0.85, -1.1);
  root.add(t);
  root.userData = { head, eye, tail: t, height: 2.1, kind: 'whale' };
  return root;
}

function skyIsland() {
  const g = new T.Group(), foot = new Shape(), isle = new T.Group(), s = new Shape(), HIGH = 7.6, LOW = 2.6;
  // Down below: the stone it was tied to.
  foot.add(cyl(0.95, 1.1, 0.35, 9), '#8d84a0', [0, 0.17, 0]).add(brick(0.95, 1.25, 0.42, 0.1), '#b9afc4', [0, 0.9, -0.1], 1, [-0.12, 0, 0.04]);
  mark(foot, [0, 0.98, 0.14], 0.6, GOLD, [-0.12, 0, 0]);
  g.add(foot.mesh());
  const chain = Array.from({ length: 9 }, (_, i) => { const m = new Shape().add(ring(0.14, 0.045, Math.PI * 2, 12), '#d9a53a', [0, 0, 0], [0.8, 1.25, 1]).mesh(); m.rotation.y = (i % 2) * HALF; g.add(m); return m; });
  // Up above: grass on a rock that comes to a point, a castle, a waterfall that never lands.
  s.add(cyl(1.75, 1.6, 0.35, 22), '#8ccf7a', [0, 0, 0]).add(cyl(1.62, 1.15, 0.75, 13), '#a98a6d', [0, -0.52, 0]).add(cyl(1.15, 0.5, 0.9, 11), '#93765c', [0.08, -1.3, 0]).add(cone(0.52, 0.9, 9), '#7d634c', [0.12, -2.1, 0], 1, [Math.PI, 0, 0]);
  const wall = '#fdf6ff', roof = '#f28bb0';
  s.add(brick(1.15, 0.85, 0.8, 0.07), wall, [0, 0.55, -0.45]).add(brick(0.36, 0.52, 0.1, 0.04), '#8a5ac0', [0, 0.42, -0.02]);
  for (const [x, z, h, r] of [[-0.68, -0.3, 1.5, 0.27], [0.68, -0.3, 1.5, 0.27], [0.05, -0.85, 2.35, 0.33]]) s.add(cyl(r, r * 1.06, h, 12), wall, [x, h / 2 + 0.1, z]).add(cone(r * 1.45, 0.75, 12), roof, [x, h + 0.45, z]).add(ball(0.07, 8, 6), GOLD, [x, h + 0.86, z]).add(cyl(0.09, 0.09, 0.06, 10), '#ffe79a', [x, h * 0.75, z + r], 1, [HALF, 0, 0]);
  s.add(cyl(0.07, 0.1, 0.5, 7), '#7d5a5c', [1.2, 0.38, 0.35]).add(ball(0.36, 12, 9), '#ffc0d2', [1.2, 0.85, 0.35], [1, 0.9, 1]);
  s.add(ball(0.32, 12, 8), '#7fd4f0', [-0.95, 0.15, 0.7], [1.3, 0.25, 0.9]).add(pill(0.17, 1.7), '#a9e6fa', [-1.12, -0.85, 1.22], [1.3, 1, 0.6]);
  for (const [x, y, z, r] of [[-1.7, -0.5, 0.5, 0.42], [-1.25, -0.72, 0.9, 0.36], [1.7, -0.4, 0.3, 0.45], [1.35, -0.75, 0.75, 0.33], [0.3, -1.1, 1.15, 0.35], [-0.2, -1.2, 1.05, 0.28]]) s.add(ball(r, 12, 9), '#ffffff', [x, y, z]);
  isle.add(s.mesh());
  const who = cirrus();
  who.scale.setScalar(0.72);
  g.add(isle, who);
  let up = HIGH;
  g.userData = {
    head: who.userData.head, eye: who.userData.eye, tail: who.userData.tail, kind: 'place', height: 2, reach: 1.25, lift: 4,
    settle(k) { up = HIGH + (LOW - HIGH) * smooth(k); isle.position.set(0.4, up, -1.6); who.visible = k > 0.75; g.userData.lift = 0.6 + up * 0.98; g.userData.height = k < 1 ? 2 : 3.4; g.userData.open = k === 1; },
    tick(t, busy = false) {
      isle.position.y = up + Math.sin(t * 0.8) * 0.12;
      isle.rotation.y = Math.sin(t * 0.3) * 0.08;
      isle.rotation.z = busy ? Math.sin(t * 9) * 0.03 : 0;
      who.position.set(-1.75 + Math.sin(t * 0.5) * 0.15, up - 1.35 + Math.sin(t * 0.8 + 1) * 0.18, 0.7);
      who.rotation.set(0, 0.35 + Math.sin(t * 0.5) * 0.1, Math.sin(t * 0.8) * 0.05);
      // Broken, the chain hangs from the island. Mended, it runs all the way down.
      const { open } = g.userData, top = isle.position.y - 2.3;
      chain.forEach((m, i) => { const k = i / 8; m.position.set(open ? 0.45 * (1 - k) : 0.5 + Math.sin(t + i * 0.4) * 0.03 * i, open ? Math.max(0.9, top - k * Math.max(0.4, top - 0.9)) : top - i * 0.27, open ? -1.6 + k * 1.3 : -1.6); m.visible = !open || top - k * 2 > -1; });
    },
  };
  g.userData.settle(0);
  return g;
}

// A stone with the mark on it, for the face of a place that is still shut.
function stone() { const s = new Shape(); s.add(ball(0.9, 18, 13), '#7d7494', [0, 0, -0.35], [1, 1.1, 0.5]); mark(s, [0, -0.05, 0.12], 0.72, GOLD); return s.mesh(); }

export const looks = { library, vault, sky: skyIsland };
export const keepers = { library: inky, vault: flint, sky: cirrus, mark: stone };
