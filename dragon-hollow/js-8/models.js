// Every character and prop, built from simple shapes. Characters face +z.
import * as T from '../vendor/three.min.js';
import { Shape, ball, dome, cyl, cone, ring, pill, brick, toonWith } from './toon.js';

const INK = '#3b2622', CREAM = '#fff0d2', PINK = '#f0958c';
const HALF = Math.PI / 2;

function eyes(x, y, z, size, { iris = INK, tall = 1.2 } = {}) {
  const s = new Shape();
  for (const side of [-1, 1]) {
    s.add(ball(size, 10, 8), INK, [side * x, y, z], [1, tall, 0.6]);
    if (iris !== INK) s.add(ball(size * 0.75, 10, 8), iris, [side * x, y, z + size * 0.32], [1, tall, 0.4])
      .add(ball(size * 0.42, 8, 6), INK, [side * x, y, z + size * 0.6], [0.8, tall, 0.4]);
    s.add(ball(size * 0.34, 8, 6), '#ffffff', [side * x + size * 0.3, y + size * 0.45, z + size * 0.62]);
  }
  return s.mesh({ lined: false, shadow: false });
}

function sleepyEyes(s, x, y, z, size) {
  for (const side of [-1, 1]) s.add(ring(size, size * 0.24, Math.PI, 8), INK, [side * x, y, z], 1, [0, 0, Math.PI]);
}

export function acorn(s, p = [0, 0, 0], size = 1, golden = false) {
  s.at(p, 0, size, () => s
    .add(ball(0.3), golden ? '#ffc935' : '#d58a3f', [0, 0.3, 0], [1, 1.15, 1])
    .add(cone(0.08, 0.16, 8), golden ? '#ffc935' : '#d58a3f', [0, -0.05, 0], 1, [Math.PI, 0, 0])
    .add(dome(0.35), golden ? '#e09a1c' : '#7d4a2c', [0, 0.4, 0], [1, 0.75, 1])
    .add(cyl(0.035, 0.05, 0.18, 8), golden ? '#e09a1c' : '#7d4a2c', [0, 0.72, 0]));
}

export function squirrel({ fur = '#c96f3b', light = CREAM, brow = null, hat = null, wear = null, glasses = false, whiskers = false } = {}) {
  const root = new T.Group();
  const body = new Shape()
    .add(ball(0.42), fur, [0, 0.52, 0], [1, 1.18, 0.95])
    .add(ball(0.32), light, [0, 0.5, 0.16], [0.95, 1.2, 0.85])
    .add(ball(0.17), fur, [-0.2, 0.1, 0.16], [0.9, 0.6, 1.5])
    .add(ball(0.17), fur, [0.2, 0.1, 0.16], [0.9, 0.6, 1.5])
    .add(pill(0.09, 0.22), fur, [-0.36, 0.6, 0.18], 1, [-0.9, 0, -0.35])
    .add(pill(0.09, 0.22), fur, [0.36, 0.6, 0.18], 1, [-0.9, 0, 0.35]);
  if (wear?.kind === 'shawl') body
    .add(cyl(0.27, 0.5, 0.34, 18), wear.color, [0, 0.82, 0])
    .add(ring(0.49, 0.035), wear.trim, [0, 0.66, 0], 1, [HALF, 0, 0])
    .add(ball(0.07, 10, 8), '#ffd75e', [0, 0.82, 0.4]);
  if (wear?.kind === 'scarf') body
    .add(ring(0.28, 0.1), wear.color, [0, 0.9, 0.02], [1, 1, 1.1], [HALF, 0, 0])
    .add(brick(0.17, 0.42, 0.08, 0.03), wear.color, [0.2, 0.68, 0.36], 1, [-0.15, 0, 0.15]);
  if (wear?.kind === 'vest') body
    .add(ball(0.435), wear.color, [0, 0.54, -0.03], [1.02, 1.04, 0.95])
    .add(ball(0.09, 10, 8), wear.trim, [-0.08, 0.86, 0.35], [1.1, 0.8, 0.6])
    .add(ball(0.09, 10, 8), wear.trim, [0.08, 0.86, 0.35], [1.1, 0.8, 0.6]);
  root.add(body.mesh());

  const head = new Shape()
    .add(ball(0.42), fur, [0, 0, 0], [1.08, 0.95, 0.98])
    .add(ball(0.2), light, [-0.12, -0.13, 0.27], [1, 0.8, 0.8])
    .add(ball(0.2), light, [0.12, -0.13, 0.27], [1, 0.8, 0.8])
    .add(ball(0.055, 10, 8), INK, [0, -0.04, 0.45], [1.25, 0.9, 0.8])
    .add(ball(0.09, 10, 8), PINK, [-0.33, -0.12, 0.25], [1, 0.7, 0.5])
    .add(ball(0.09, 10, 8), PINK, [0.33, -0.12, 0.25], [1, 0.7, 0.5]);
  for (const side of [-1, 1]) head
    .add(cone(0.15, 0.36, 12), fur, [side * 0.27, 0.42, -0.02], [1, 1, 0.6], [0, 0, -side * 0.22])
    .add(cone(0.08, 0.2, 10), PINK, [side * 0.265, 0.39, 0.06], [1, 1, 0.4], [0, 0, -side * 0.22]);
  if (brow) for (const side of [-1, 1]) head.add(ball(0.1, 10, 8), brow, [side * 0.18, 0.2, 0.36], [1.25, 0.45, 0.6], [0, 0, side * -0.3]);
  if (whiskers) for (const side of [-1, 1]) head.add(ball(0.13, 12, 8), brow ?? '#ffffff', [side * 0.13, -0.16, 0.43], [1.35, 0.55, 0.5], [0, 0, side * -0.35]);
  if (glasses) {
    for (const side of [-1, 1]) head.add(ring(0.125, 0.018), '#d99a2b', [side * 0.17, 0.05, 0.44]);
    head.add(cyl(0.014, 0.014, 0.1, 6), '#d99a2b', [0, 0.06, 0.47], 1, [0, 0, HALF]);
  }
  if (hat === 'cap') head
    .add(dome(0.38), '#5d7a8c', [0, 0.2, -0.02], [1.02, 0.7, 1.05])
    .add(ball(0.3), '#4d6777', [0, 0.23, 0.28], [1, 0.16, 0.75]);
  if (hat === 'straw') head
    .add(cyl(0.62, 0.66, 0.05, 22), '#f0cf7a', [0, 0.26, 0])
    .add(dome(0.34), '#f0cf7a', [0, 0.27, 0], [1, 0.85, 1])
    .add(cyl(0.35, 0.35, 0.09, 20), '#e0637a', [0, 0.32, 0])
    .add(ball(0.09, 10, 8), '#ffffff', [0.26, 0.36, 0.26]);
  if (hat === 'bow') head
    .add(ball(0.12, 10, 8), '#e85d75', [0.02, 0.4, 0.14], [1.2, 0.85, 0.6], [0, 0, 0.4])
    .add(ball(0.12, 10, 8), '#e85d75', [0.24, 0.42, 0.14], [1.2, 0.85, 0.6], [0, 0, -0.4])
    .add(ball(0.06, 8, 8), '#ffd75e', [0.13, 0.4, 0.2]);
  const headGroup = head.mesh();
  headGroup.position.set(0, 1.18, 0.05);
  const eye = eyes(0.17, 0.05, 0.36, 0.068);
  headGroup.add(eye);
  root.add(headGroup);

  const tail = new Shape();
  const curl = [[0, 0, 0, 0.16], [0, 0.14, -0.2, 0.22], [0, 0.4, -0.32, 0.27], [0, 0.72, -0.32, 0.31], [0, 1.0, -0.22, 0.29], [0, 1.18, -0.28, 0.23]];
  curl.forEach(([x, y, z, r], i) => tail.add(ball(r, 14, 10), i > 3 ? light : fur, [x, y, z]));
  const tailGroup = tail.mesh();
  tailGroup.position.set(0, 0.18, -0.28);
  root.add(tailGroup);

  root.userData = { head: headGroup, tail: tailGroup, eye, height: 1.95, kind: 'squirrel' };
  return root;
}

export function capybara({ fur = '#b98357', orange = false, towel = false, flower = false, sleepy = false } = {}) {
  const dark = '#8a5a3b';
  const root = new T.Group();
  const body = new Shape().add(ball(0.62), fur, [0, 0.68, -0.05], [0.95, 0.86, 1.28]);
  for (const x of [-0.3, 0.3]) for (const z of [-0.5, 0.42]) body.add(pill(0.13, 0.2), dark, [x, 0.2, z]);
  root.add(body.mesh());
  const head = new Shape()
    .add(brick(0.62, 0.56, 0.86, 0.24), fur, [0, 0, 0.1])
    .add(brick(0.54, 0.38, 0.26, 0.12), dark, [0, -0.05, 0.48])
    .add(ball(0.035, 8, 6), INK, [-0.1, 0.03, 0.61])
    .add(ball(0.035, 8, 6), INK, [0.1, 0.03, 0.61])
    .add(ring(0.07, 0.014, Math.PI, 8), INK, [0, -0.1, 0.6], 1, [0, 0, Math.PI])
    .add(ball(0.08, 10, 8), PINK, [-0.31, -0.08, 0.26], [0.4, 0.7, 1])
    .add(ball(0.08, 10, 8), PINK, [0.31, -0.08, 0.26], [0.4, 0.7, 1]);
  for (const side of [-1, 1]) head
    .add(ball(0.12, 12, 8), fur, [side * 0.26, 0.29, -0.2], [0.8, 1, 0.55])
    .add(ball(0.07, 10, 8), PINK, [side * 0.27, 0.29, -0.15], [0.8, 1, 0.4]);
  if (sleepy) sleepyEyes(head, 0.2, 0.22, 0.47, 0.065);
  if (orange) head
    .add(ball(0.2), '#ff9a2e', [0, 0.45, 0.06], [1, 0.9, 1])
    .add(ball(0.09, 8, 6), '#5fa648', [0.08, 0.63, 0.06], [1.3, 0.3, 0.7], [0, 0, 0.4]);
  if (towel) head
    .add(brick(0.5, 0.1, 0.42, 0.045), '#ffffff', [0, 0.33, 0.04])
    .add(brick(0.44, 0.09, 0.38, 0.04), '#8fd0e0', [0, 0.41, 0.04]);
  if (flower) {
    for (let i = 0; i < 5; i++) head.add(ball(0.075, 8, 6), '#ff8fab', [0.22 + Math.cos(i * 1.257) * 0.09, 0.34 + Math.sin(i * 1.257) * 0.09, 0.1], [1, 1, 0.5]);
    head.add(ball(0.05, 8, 6), '#ffd75e', [0.22, 0.34, 0.14]);
  }
  const headGroup = head.mesh();
  headGroup.position.set(0, 1.08, 0.66);
  let eye = null;
  if (!sleepy) { eye = eyes(0.235, 0.15, 0.5, 0.055); headGroup.add(eye); }
  root.add(headGroup);
  root.userData = { head: headGroup, eye, height: 1.75, kind: 'capybara' };
  return root;
}

export function tomcat({ fur = '#f0963c', stripe = '#cf6f22', light = CREAM, awake = false, iris = '#8fcf5a' } = {}) {
  const root = new T.Group();
  const body = new Shape()
    .add(ball(0.72), fur, [0, 0.52, -0.1], [1.08, 0.78, 1.25])
    .add(ball(0.4), light, [0, 0.38, 0.5], [1.05, 0.8, 0.7])
    .add(ball(0.15, 12, 9), light, [-0.24, 0.12, 0.74], [1, 0.75, 1.4])
    .add(ball(0.15, 12, 9), light, [0.24, 0.12, 0.74], [1, 0.75, 1.4]);
  if (stripe) for (const z of [-0.62, -0.3, 0.02]) {
    const k = Math.sqrt(1 - ((z + 0.1) / 0.92) ** 2);
    body.add(ring(0.72 * k, 0.05, Math.PI * 0.7, 14), stripe, [0, 0.52, z], [1.08, 0.79, 1.3], [0, 0, Math.PI * 0.15]);
  }
  const tail = [[0.6, -0.6], [0.82, -0.34], [0.9, -0.02], [0.84, 0.28], [0.68, 0.52]];
  tail.forEach(([x, z], i) => body.add(ball(0.15, 12, 9), i === 4 ? light : i % 2 && stripe ? stripe : fur, [x, 0.17, z]));
  root.add(body.mesh());
  const head = new Shape()
    .add(ball(0.46), fur, [0, 0, 0], [1.16, 0.9, 0.92])
    .add(ball(0.16, 12, 9), light, [-0.12, -0.13, 0.36], [1.1, 0.8, 0.7])
    .add(ball(0.16, 12, 9), light, [0.12, -0.13, 0.36], [1.1, 0.8, 0.7])
    .add(ball(0.05, 8, 6), PINK, [0, -0.04, 0.47], [1.3, 0.9, 0.7]);
  for (const side of [-1, 1]) {
    head.add(cone(0.19, 0.32, 12), fur, [side * 0.31, 0.38, -0.02], [1, 1, 0.6], [0, 0, -side * 0.3])
      .add(cone(0.11, 0.2, 10), PINK, [side * 0.305, 0.37, 0.07], [1, 1, 0.4], [0, 0, -side * 0.3]);
    for (const tilt of [-0.15, 0.12]) head.add(cyl(0.01, 0.01, 0.34, 5), '#fffaf0', [side * 0.4, -0.12 + tilt * 0.4, 0.34], 1, [0, side * 0.5, HALF + side * tilt]);
  }
  if (stripe) for (const x of [-0.12, 0, 0.12]) head.add(ball(0.035, 8, 6), stripe, [x, 0.33, 0.28], [0.8, 3, 1], [-0.5, 0, 0]);
  if (!awake) sleepyEyes(head, 0.2, 0.06, 0.41, 0.08);
  const headGroup = head.mesh();
  headGroup.position.set(0, 0.86, 0.6);
  let eye = null;
  if (awake) { eye = eyes(0.2, 0.06, 0.37, 0.085, { iris }); headGroup.add(eye); }
  root.add(headGroup);
  root.userData = { head: headGroup, eye, height: 1.5, kind: 'tomcat' };
  return root;
}

// ---------- the neighbors: one of each kind ----------

function neighbor(kind, height, body, head, at, eye, tail) {
  const root = new T.Group(), headGroup = head.mesh();
  headGroup.position.set(...at);
  headGroup.add(eye);
  root.add(body.mesh(), headGroup);
  if (tail) root.add(tail);
  root.userData = { head: headGroup, eye, tail, height, kind };
  return root;
}

export function hedgehog() {
  const face = '#f3d3a4', spine = '#7a5240', tip = '#a87a5c';
  const body = new Shape()
    .add(ball(0.5), spine, [0, 0.52, -0.08], [1.05, 1, 1])
    .add(ball(0.4), face, [0, 0.46, 0.14], [0.95, 1, 0.9])
    .add(ring(0.33, 0.1), '#3f9fb5', [0, 0.8, 0.1], [1, 1.05, 1.1], [HALF, 0, 0])
    .add(brick(0.18, 0.4, 0.08, 0.03), '#3f9fb5', [-0.2, 0.6, 0.48], 1, [-0.15, 0, -0.12]);
  for (const side of [-1, 1]) body
    .add(ball(0.13, 12, 9), face, [side * 0.2, 0.08, 0.26], [0.9, 0.6, 1.4])
    .add(pill(0.075, 0.14), face, [side * 0.36, 0.52, 0.34], 1, [-1, 0, side * 0.4]);
  // Knitting is always close at hand.
  body.add(ball(0.24), '#f2604f', [0.72, 0.24, 0.3]).add(ring(0.235, 0.022), '#ffb0a4', [0.72, 0.24, 0.3], 1, [0.5, 0.6, 0]).add(ring(0.235, 0.022), '#ffb0a4', [0.72, 0.24, 0.3], 1, [1.4, -0.3, 0])
    .add(cyl(0.02, 0.02, 0.62, 6), '#ffd75e', [0.74, 0.5, 0.24], 1, [0.2, 0, -0.5]).add(cyl(0.02, 0.02, 0.62, 6), '#ffd75e', [0.7, 0.5, 0.24], 1, [0.2, 0, 0.5]);
  const head = new Shape()
    .add(ball(0.42), spine, [0, 0.04, -0.08], [1.1, 1, 0.95])
    .add(ball(0.34), face, [0, -0.05, 0.13], [1.05, 0.9, 0.95])
    .add(cone(0.17, 0.3, 14), face, [0, -0.1, 0.48], 1, [HALF, 0, 0])
    .add(ball(0.075, 10, 8), INK, [0, -0.09, 0.64]);
  for (const side of [-1, 1]) head
    .add(ball(0.12, 12, 8), face, [side * 0.33, 0.24, 0.12], [1, 1, 0.5])
    .add(ball(0.075, 10, 8), PINK, [side * 0.26, -0.13, 0.33], [1, 0.7, 0.6]);
  const prickle = (s, from, r, rows) => {
    for (let i = 0; i < rows; i++) for (let k = 0; k < 7; k++) {
      const up = 0.15 + i * 0.4;
      s.at(from, Math.PI + (k - 3 + (i % 2) * 0.5) * 0.44, 1, () => s.add(cone(0.09, 0.3, 6), i % 2 ? tip : spine, [0, r * Math.sin(up), r * Math.cos(up)], 1, [HALF - up, 0, 0]));
    }
  };
  prickle(body, [0, 0.45, -0.08], 0.56, 3);
  prickle(head, [0, 0.04, -0.06], 0.47, 4);
  return neighbor('hedgehog', 1.6, body, head, [0, 1.1, 0.06], eyes(0.15, 0.04, 0.42, 0.062));
}

export function owl() {
  const down = '#b98a62', wing = '#8c6246', pale = '#fbe6c4';
  const body = new Shape()
    .add(ball(0.5), down, [0, 0.62, 0], [1, 1.15, 0.9])
    .add(ball(0.38), pale, [0, 0.56, 0.2], [0.95, 1.15, 0.75])
    .add(ball(0.2, 10, 8), wing, [0, 0.3, -0.45], [1.1, 0.5, 1.3], [0.5, 0, 0]);
  for (const side of [-1, 1]) {
    body.add(ball(0.33), wing, [side * 0.46, 0.62, -0.02], [0.4, 1.25, 0.85], [0, 0, side * 0.2]);
    for (const x of [-0.08, 0, 0.08]) body.add(ball(0.055, 8, 6), '#f0a53a', [side * 0.2 + x, 0.05, 0.3], [0.9, 0.8, 1.8]);
  }
  for (const [x, y] of [[-0.15, 0.64], [0.15, 0.64], [0, 0.5], [-0.17, 0.38], [0.17, 0.38]]) body.add(ball(0.05, 8, 6), down, [x, y, 0.47], [1.3, 0.8, 0.5]);
  for (const side of [-1, 1]) body.add(cone(0.12, 0.2, 10), '#e0637a', [side * 0.11, 0.93, 0.42], 1, [0, 0, side * HALF]);
  body.add(ball(0.06, 8, 6), '#ffd75e', [0, 0.93, 0.45]);
  const head = new Shape().add(ball(0.47), down, [0, 0, 0], [1.12, 0.9, 0.95]).add(cone(0.075, 0.18, 10), '#f0a53a', [0, -0.08, 0.5], [1, 1, 0.8], [Math.PI - 0.35, 0, 0]);
  for (const side of [-1, 1]) head
    .add(ball(0.23), pale, [side * 0.2, 0.03, 0.33], [1, 1, 0.45])
    .add(cone(0.13, 0.36, 10), wing, [side * 0.36, 0.42, 0.02], [1, 1, 0.6], [0, 0, side * -0.5]);
  return neighbor('owl', 1.95, body, head, [0, 1.36, 0.03], eyes(0.19, 0.04, 0.42, 0.115, { iris: '#ffc94a', tall: 1 }));
}

export function mole() {
  const fur = '#6d6680', hand = '#f2b3a6';
  const body = new Shape()
    .add(ball(0.5), fur, [0, 0.52, 0], [1.02, 1.1, 0.95])
    .add(ball(0.44), '#d9603f', [0, 0.44, 0.07], [1.08, 0.95, 0.98])
    .add(ball(0.06, 8, 6), '#ffd75e', [-0.22, 0.62, 0.46]).add(ball(0.06, 8, 6), '#ffd75e', [0.22, 0.62, 0.46]);
  for (const side of [-1, 1]) {
    body.add(ball(0.14, 12, 9), hand, [side * 0.2, 0.07, 0.24], [1, 0.6, 1.5]).add(ball(0.17, 12, 9), hand, [side * 0.52, 0.55, 0.28], [0.9, 1, 0.6]);
    for (const k of [-1, 0, 1]) body.add(cone(0.035, 0.14, 7), '#fff6e2', [side * 0.55 + k * 0.08, 0.73, 0.31]);
  }
  const head = new Shape()
    .add(ball(0.42), fur, [0, 0, 0], [1.08, 0.95, 1])
    .add(ball(0.22), '#8b849d', [0, -0.1, 0.32], [1.1, 0.8, 1.1])
    .add(ball(0.1, 12, 9), '#f0857c', [0, -0.05, 0.57])
    .add(dome(0.42), '#ffc83d', [0, 0.14, -0.03], [1.08, 0.9, 1.05])
    .add(cyl(0.5, 0.52, 0.05, 22), '#ffc83d', [0, 0.15, 0.02])
    .add(cyl(0.12, 0.14, 0.12, 14), '#8f6042', [0, 0.34, 0.37], 1, [HALF - 0.3, 0, 0])
    .add(ball(0.1, 12, 9), '#fff7c9', [0, 0.36, 0.43], [1, 1, 0.5]);
  for (const side of [-1, 1]) head.add(ball(0.08, 10, 8), PINK, [side * 0.31, -0.13, 0.26], [1, 0.7, 0.5]);
  return neighbor('mole', 1.8, body, head, [0, 1.16, 0.04], eyes(0.2, 0.05, 0.37, 0.05));
}

export function fox() {
  const fur = '#ee7f36', pale = '#fff3df', sock = '#5b3a34';
  const body = new Shape()
    .add(ball(0.4), fur, [0, 0.58, 0], [0.98, 1.25, 0.92]).add(ball(0.29), pale, [0, 0.62, 0.17], [0.9, 1.2, 0.8])
    .add(brick(0.1, 0.85, 0.05, 0.02), '#7d5138', [0, 0.66, 0.42], [1, 1, 1], [-0.05, 0, 0.7])
    .add(brick(0.34, 0.3, 0.18, 0.06), '#9a6641', [0.42, 0.42, 0.2]).add(cyl(0.05, 0.05, 0.42, 10), pale, [0.42, 0.62, 0.18], 1, [0, 0, 0.35]);
  for (const side of [-1, 1]) body.add(ball(0.15, 12, 9), sock, [side * 0.19, 0.09, 0.16], [0.9, 0.65, 1.5]).add(pill(0.08, 0.24), sock, [side * 0.36, 0.62, 0.17], 1, [-0.8, 0, side * 0.35]);
  const head = new Shape()
    .add(ball(0.42), fur, [0, 0, 0], [1.12, 0.92, 0.95])
    .add(cone(0.2, 0.42, 14), pale, [0, -0.13, 0.46], [1.1, 1, 0.8], [HALF, 0, 0]).add(ball(0.07, 10, 8), INK, [0, -0.1, 0.67])
    .add(cyl(0.5, 0.54, 0.05, 22), '#8d9a5b', [0, 0.25, -0.04]).add(dome(0.33), '#8d9a5b', [0, 0.26, -0.04], [1.05, 0.95, 1]).add(cyl(0.345, 0.35, 0.09, 20), '#5b3a34', [0, 0.31, -0.04]);
  for (const side of [-1, 1]) head
    .add(ball(0.2, 12, 9), pale, [side * 0.26, -0.13, 0.24], [0.9, 0.75, 0.7])
    .add(cone(0.17, 0.42, 12), fur, [side * 0.42, 0.42, -0.04], [1, 1, 0.6], [0, 0, side * -0.4])
    .add(cone(0.09, 0.24, 10), sock, [side * 0.42, 0.4, 0.05], [1, 1, 0.4], [0, 0, side * -0.4]);
  const tail = new Shape();
  [[0, 0, 0, 0.13], [0.12, 0.08, -0.2, 0.2], [0.28, 0.24, -0.34, 0.25], [0.4, 0.48, -0.38, 0.25], [0.44, 0.72, -0.34, 0.18]].forEach(([x, y, z, r], i) => tail.add(ball(r, 14, 10), i > 3 ? pale : fur, [x, y, z]));
  const tailGroup = tail.mesh();
  tailGroup.position.set(0, 0.24, -0.28);
  return neighbor('fox', 2, body, head, [0, 1.3, 0.05], eyes(0.18, 0.04, 0.36, 0.066), tailGroup);
}

export function tortoise() {
  const skin = '#a9c46c', shell = '#8a6a3f', plate = '#c99b55';
  const body = new Shape()
    .add(dome(0.8, 24), shell, [0, 0.34, -0.12], [1, 0.95, 1.12])
    .add(ring(0.78, 0.1, Math.PI * 2, 28), plate, [0, 0.36, -0.12], [1, 1.12, 1], [HALF, 0, 0])
    .add(ball(0.7), '#e8d9a0', [0, 0.32, -0.12], [1, 0.25, 1.12])
    .add(ball(0.24, 12, 9), plate, [0, 1.06, -0.12], [1.2, 0.32, 1.2]);
  for (let i = 0; i < 6; i++) body.at([0, 0.34, -0.12], i * 1.047 + 0.52, 1, () => body.add(ball(0.23, 12, 9), plate, [0, 0.5, 0.62], [1, 0.35, 1], [0.85, 0, 0]));
  for (const x of [-0.5, 0.5]) for (const z of [-0.65, 0.42]) body.add(pill(0.16, 0.14), skin, [x, 0.2, z]);
  body.add(pill(0.17, 0.4), skin, [0, 0.62, 0.78], 1, [0.5, 0, 0]);
  const head = new Shape()
    .add(ball(0.34), skin, [0, 0, 0], [1, 0.95, 1.1])
    .add(ring(0.12, 0.018, Math.PI, 10), INK, [0, -0.08, 0.35], 1, [0.2, 0, Math.PI])
    .add(cyl(0.012, 0.012, 0.1, 6), '#d99a2b', [0, 0.09, 0.38], 1, [0, 0, HALF]);
  for (const side of [-1, 1]) head.add(ball(0.07, 10, 8), PINK, [side * 0.24, -0.08, 0.26], [1, 0.7, 0.6]).add(ring(0.115, 0.017), '#d99a2b', [side * 0.16, 0.08, 0.37], 1, [0, side * 0.25, 0]);
  for (let i = 0; i < 5; i++) head.add(ball(0.075, 8, 6), '#ffffff', [0.18 + Math.cos(i * 1.257) * 0.09, 0.32 + Math.sin(i * 1.257) * 0.05, 0.06 + Math.sin(i * 1.257) * 0.07], [1, 0.8, 1]);
  head.add(ball(0.06, 8, 6), '#ffd75e', [0.18, 0.37, 0.08]);
  return neighbor('tortoise', 1.7, body, head, [0, 1.02, 1.0], eyes(0.15, 0.08, 0.3, 0.056));
}

export const cast = {
  player: () => squirrel({ fur: '#d9803f', wear: { kind: 'scarf', color: '#3f9fb5' } }),
  hazel: () => squirrel({ fur: '#a9583a', brow: '#fff7ea', glasses: true, hat: 'bow', wear: { kind: 'shawl', color: '#9b6bb8', trim: '#f4d6ff' } }),
  walnut: () => squirrel({ fur: '#8f8b92', light: '#f3efea', brow: '#ffffff', whiskers: true, hat: 'cap', wear: { kind: 'vest', color: '#3f7f6b', trim: '#e85d4a' } }),
  maple: () => squirrel({ fur: '#e0a868', light: '#fff6e2', brow: '#fffaf0', hat: 'straw', wear: { kind: 'shawl', color: '#e0637a', trim: '#ffd9df' } }),
  yuzu: () => capybara({ orange: true }),
  mochi: () => capybara({ fur: '#cc9a6b', towel: true, sleepy: true }),
  clover: () => capybara({ fur: '#a9744d', flower: true, sleepy: true }),
  biscuit: () => tomcat(),
  gravy: () => tomcat({ fur: '#8d95a3', stripe: '#68707f', light: '#f4f4f4' }),
  dumpling: () => tomcat({ fur: '#454250', stripe: null, light: '#ffffff' }),
  bramble: hedgehog, luna: owl, truffle: mole, scout: fox, sage: tortoise,
};

// ---------- scenery ----------

export function tree(s, p, size, [a, b], trunk = '#8a5a3c') {
  s.at(p, p[0] * 3, size, () => s
    .add(cyl(0.18, 0.3, 1.3, 9), trunk, [0, 0.6, 0])
    .add(ball(0.95, 14, 10), a, [0, 1.9, 0], [1, 0.92, 1])
    .add(ball(0.66, 12, 9), b, [0.55, 1.55, 0.35])
    .add(ball(0.6, 12, 9), a, [-0.6, 1.5, 0.2])
    .add(ball(0.62, 12, 9), b, [0.05, 2.55, 0.05]));
}

export function pine(s, p, size, [a, b], cap) {
  s.at(p, p[2], size, () => {
    s.add(cyl(0.16, 0.24, 0.8, 9), '#7d5138', [0, 0.35, 0]);
    [[1, 1.3, 1.25], [0.8, 1.2, 1.95], [0.55, 1.1, 2.6]].forEach(([r, h, y], i) => s.add(cone(r, h, 13), i % 2 ? b : a, [0, y, 0]));
    if (cap) s.add(cone(0.33, 0.6, 13), cap, [0, 2.87, 0]);
  });
}

export function flower(s, p, color, size = 1) {
  s.at(p, p[0], size, () => {
    s.add(cyl(0.025, 0.03, 0.34, 5), '#5fa648', [0, 0.17, 0]);
    for (let i = 0; i < 5; i++) s.add(ball(0.09, 7, 5), color, [Math.cos(i * 1.257) * 0.11, 0.38, Math.sin(i * 1.257) * 0.11], [1, 0.6, 1]);
    s.add(ball(0.075, 7, 5), '#ffd75e', [0, 0.41, 0]);
  });
}

export function oak(s, p, [a, b]) {
  s.at(p, 0, 1, () => {
    s.add(cyl(1.0, 1.55, 3.2, 14), '#8f6042', [0, 1.5, 0]);
    for (let i = 0; i < 6; i++) s.add(ball(0.5, 10, 8), '#8f6042', [Math.cos(i * 1.05) * 1.35, 0.1, Math.sin(i * 1.05) * 1.35], [1.3, 0.6, 1.3]);
    s.add(brick(0.95, 1.4, 0.16, 0.07), '#d9553f', [0, 0.72, 1.42], 1, [-0.17, 0, 0])
      .add(ring(0.5, 0.09, Math.PI, 14), '#ffe0a3', [0, 1.32, 1.3], 1, [-0.17, 0, 0])
      .add(ball(0.06, 8, 6), '#ffd75e', [0.3, 0.72, 1.54])
      .add(cyl(0.3, 0.3, 0.1, 18), '#ffe79a', [0.05, 2.25, 1.17], 1, [HALF - 0.17, 0, 0])
      .add(ring(0.31, 0.06), '#6d432d', [0.05, 2.25, 1.22], 1, [-0.17, 0, 0]);
    [[0, 4.7, 0, 2.3, a], [1.9, 4.0, 0.4, 1.4, b], [-1.9, 4.1, 0.3, 1.5, b], [0.6, 5.9, -0.3, 1.5, b], [-0.7, 4.0, 1.4, 1.1, a], [1, 4.2, -1.3, 1.4, a]]
      .forEach(([x, y, z, r, c]) => s.add(ball(r, 18, 13), c, [x, y, z], [1, 0.85, 1]));
    acorn(s, [1.35, 2.75, 1.5], 0.8, true);
    acorn(s, [-1.5, 2.7, 1.45], 0.8, true);
  });
}

// The elders live in giant acorns.
export function acornHouse(s, p, turn, { wall, roof, door }) {
  s.at(p, turn, 1, () => {
    s.add(ball(1.5, 24, 16), wall, [0, 1.15, 0], [1, 1.05, 1])
      .add(dome(1.78, 24), roof, [0, 1.75, 0], [1, 0.82, 1])
      .add(ring(1.72, 0.14, Math.PI * 2, 28), roof, [0, 1.78, 0], 1, [HALF, 0, 0])
      .add(cyl(0.16, 0.22, 0.6, 10), '#6d432d', [0.15, 3.35, 0], 1, [0, 0, -0.2])
      .add(brick(0.8, 1.25, 0.2, 0.09), door, [0, 0.65, 1.4])
      .add(ring(0.42, 0.08, Math.PI, 14), '#ffe9c2', [0, 1.2, 1.46])
      .add(ball(0.06, 8, 6), '#ffd75e', [0.25, 0.65, 1.52])
      .add(brick(1.1, 0.14, 0.5, 0.05), '#cfc3b4', [0, 0.05, 1.75]);
    for (const side of [-1, 1]) s
      .add(cyl(0.25, 0.25, 0.12, 16), '#ffe79a', [side * 0.95, 1.2, 1.14], 1, [HALF, 0, -side * 0.7])
      .add(ring(0.25, 0.06), '#6d432d', [side * 0.98, 1.2, 1.18], 1, [0, side * 0.7, 0]);
    for (let i = 0; i < 9; i++) {
      const t = i * 0.7, y = 0.3 + (i % 3) * 0.3;
      s.add(ball(0.13, 8, 6), '#ffffff', [Math.sin(t) * 1.78 * Math.cos(y), 1.75 + Math.sin(y) * 1.46, Math.cos(t) * 1.78 * Math.cos(y)], [1, 0.7, 1]);
    }
  });
}

export function hotSpring(s, p, r) {
  s.at(p, 0, 1, () => {
    const n = 15;
    for (let i = 0; i < n; i++) {
      const t = (i / n) * Math.PI * 2;
      s.add(ball(0.5, 10, 8), ['#a9a3a0', '#c0b8b1', '#96908f'][i % 3], [Math.cos(t) * r, 0.14, Math.sin(t) * r], [1.15, 0.72, 0.95], [0, -t, 0]);
    }
    s.add(cyl(0.08, 0.08, 1.7, 8), '#7d5138', [-r - 0.5, 0.8, r * 0.4])
      .add(brick(1.3, 0.62, 0.12, 0.05), '#e3b77c', [-r - 0.5, 1.45, r * 0.4 + 0.05])
      .add(brick(1.0, 0.3, 0.16, 0.05), '#6fc3cf', [-r - 0.5, 1.45, r * 0.4 + 0.06]);
  });
}

export function bookStall(s, p, turn) {
  const spines = ['#d9553f', '#3f9fb5', '#f0b83a', '#7a9b46', '#9b6bb8', '#e0859a'];
  s.at(p, turn, 1, () => {
    s.add(brick(2.8, 2.2, 0.5, 0.08), '#9a6641', [0, 1.1, 0]);
    for (const y of [0.35, 1.0, 1.65]) {
      s.add(brick(2.5, 0.52, 0.2, 0.04), '#6d432d', [0, y + 0.06, 0.2]);
      for (let i = 0; i < 11; i++) s.add(brick(0.18, 0.4 + ((i * 7) % 3) * 0.04, 0.24, 0.03), spines[(i * 5 + Math.round(y * 3)) % 6], [-1.1 + i * 0.22, y + 0.03, 0.26], 1, [0, 0, i % 5 === 4 ? 0.12 : 0]);
    }
    s.add(brick(3.2, 0.16, 1.5, 0.06), '#d9553f', [0, 2.42, 0.3], 1, [0.16, 0, 0]);
    for (let i = 0; i < 4; i++) s.add(brick(0.4, 0.17, 1.52, 0.06), '#fff0d2', [-1.2 + i * 0.8, 2.43, 0.3], 1, [0.16, 0, 0]);
  });
}

export function flowerTable(s, p) {
  s.at(p, 0, 1, () => {
    s.add(cyl(1.15, 1.15, 0.14, 26), '#c98d57', [0, 0.72, 0]).add(cyl(0.16, 0.4, 0.7, 12), '#8f6042', [0, 0.35, 0]);
    [[-0.55, -0.1, '#ff8fab', '#6fc3cf'], [0.05, -0.45, '#ffffff', '#d9553f'], [0.6, 0, '#b58be0', '#ffd75e'], [0, 0.45, '#ff9d5c', '#8cc46a']].forEach(([x, z, petals, pot]) => {
      s.add(cyl(0.2, 0.14, 0.26, 12), pot, [x, 0.92, z]);
      flower(s, [x, 0.98, z], petals, 1.25);
    });
  });
}

export function cart(s, p, turn) {
  s.at(p, turn, 1, () => {
    s.add(brick(1.9, 0.6, 1.1, 0.08), '#c98d57', [0, 0.72, 0]).add(brick(1.98, 0.12, 1.18, 0.05), '#8f6042', [0, 1.0, 0]);
    for (const z of [-0.6, 0.6]) s.add(ring(0.4, 0.08), '#6d432d', [0, 0.42, z]).add(ball(0.12, 8, 6), '#ffd75e', [0, 0.42, z]);
    s.add(cyl(0.05, 0.05, 1.2, 7), '#8f6042', [-1.4, 0.75, 0.4], 1, [0, 0, HALF]).add(cyl(0.05, 0.05, 1.2, 7), '#8f6042', [-1.4, 0.75, -0.4], 1, [0, 0, HALF]);
  });
}

export function leafPile(s, p, color) {
  s.at(p, p[0], 1, () => s
    .add(ball(0.42, 12, 8), color, [0, 0.08, 0], [1.15, 0.6, 1])
    .add(ball(0.2, 8, 6), '#e98a3a', [0.2, 0.26, 0.16], [1, 0.4, 0.8], [0.3, 0, 0.4])
    .add(ball(0.17, 8, 6), '#d9553f', [-0.2, 0.25, 0.14], [1, 0.4, 0.8], [0.4, 0, -0.3]));
}

export function bench(s, p, turn) {
  s.at(p, turn, 1, () => {
    for (const z of [-0.14, 0.14]) s.add(brick(1.9, 0.1, 0.24, 0.04), '#d99a5b', [0, 0.5, z]);
    for (const y of [0.78, 1.02]) s.add(brick(1.9, 0.18, 0.09, 0.04), '#d99a5b', [0, y, -0.32]);
    for (const x of [-0.75, 0.75]) s.add(brick(0.12, 0.5, 0.5, 0.04), '#6d432d', [x, 0.25, 0]).add(brick(0.12, 0.7, 0.1, 0.04), '#6d432d', [x, 0.75, -0.38]);
  });
}

const lamp = (s, x, z) => s
  .add(cyl(0.06, 0.1, 1.7, 8), '#5c4a4a', [x, 0.85, z])
  .add(brick(0.34, 0.4, 0.34, 0.08), '#ffe28a', [x, 1.85, z])
  .add(cone(0.32, 0.24, 4), '#5c4a4a', [x, 2.17, z], 1, [0, Math.PI / 4, 0]);

// One new sight for each finished day, in this order. `r` keeps walkers clear.
export const landmarks = [
  { name: 'lanterns around the plaza', at: [0, 2.5], look: 3, blocks: [[-3.4, 1.2, 0.3], [3.4, 1.2, 0.3], [-3, 4.9, 0.3], [3, 4.9, 0.3]],
    build: (s) => [[-3.4, -1.3], [3.4, -1.3], [-3, 2.4], [3, 2.4]].forEach(([x, z]) => lamp(s, x, z)) },
  { name: 'a wooden bench, with a very sleepy tomcat', at: [-4.4, 7], blocks: [[-4.4, 7, 1.1]], cat: 'gravy', build: (s) => bench(s, [0, 0, 0], 0.3) },
  { name: 'a rose arch', at: [4.7, 6.2], blocks: [[3.8, 6.2, 0.3], [5.6, 6.2, 0.3]], build: (s) => {
    s.add(ring(0.95, 0.09, Math.PI, 18), '#ffffff', [0, 1.3, 0]);
    for (const x of [-0.95, 0.95]) s.add(cyl(0.09, 0.09, 1.35, 8), '#ffffff', [x, 0.65, 0]);
    for (let i = 0; i < 13; i++) {
      const t = (i / 12) * Math.PI;
      s.add(ball(0.2, 9, 7), i % 2 ? '#6aa84f' : '#ff8fab', [Math.cos(t) * 0.97, 1.3 + Math.sin(t) * 0.97, i % 3 ? 0.1 : -0.1]);
    }
  } },
  { name: 'a bubbling fountain', at: [-9.4, 7.6], blocks: [[-9.4, 7.6, 1.5]], build: (s) => s
    .add(cyl(1.3, 1.4, 0.45, 22), '#d8cfc4', [0, 0.22, 0]).add(cyl(1.12, 1.12, 0.06, 22), '#7fd3e0', [0, 0.45, 0])
    .add(cyl(0.16, 0.24, 1.0, 10), '#d8cfc4', [0, 0.8, 0]).add(cyl(0.62, 0.3, 0.2, 18), '#d8cfc4', [0, 1.3, 0])
    .add(cyl(0.52, 0.52, 0.05, 18), '#7fd3e0', [0, 1.4, 0]).add(ball(0.2, 10, 8), '#b9ecf2', [0, 1.52, 0], [1, 1.5, 1]) },
  { name: 'a vegetable patch', at: [-11.2, 3.2], blocks: [[-11.2, 3.2, 1.3]], build: (s) => {
    s.add(brick(2.4, 0.2, 1.8, 0.08), '#8a5a3c', [0, 0.06, 0]);
    for (const x of [-0.75, 0, 0.75]) s.add(ball(0.32, 12, 9), '#f08a2e', [x, 0.36, -0.4], [1.1, 0.85, 1.1]).add(cyl(0.04, 0.05, 0.16, 6), '#5fa648', [x, 0.66, -0.4])
      .add(ball(0.24, 10, 8), '#8cc46a', [x, 0.32, 0.4]).add(ball(0.15, 8, 6), '#b7dd8a', [x, 0.46, 0.45]);
  } },
  { name: 'a windmill that turns in the breeze', at: [-5.2, -9.6], blocks: [[-5.2, -9.6, 1.5]], spin: true, build: (s) => s
    .add(cyl(0.8, 1.25, 3.4, 14), '#fff0d2', [0, 1.7, 0]).add(cone(1.05, 1.0, 14), '#d9553f', [0, 3.9, 0])
    .add(brick(0.7, 1.1, 0.2, 0.08), '#3f9fb5', [0, 0.55, 1.12], 1, [-0.12, 0, 0]).add(cyl(0.22, 0.22, 0.12, 14), '#ffe79a', [0, 2.1, 0.98], 1, [HALF - 0.12, 0, 0]) },
  { name: 'a duck pond', at: [11.4, 7.4], blocks: [[11.4, 7.4, 2.1]], build: (s) => {
    s.add(cyl(1.75, 1.75, 0.08, 26), '#7fd3e0', [0, 0.04, 0]);
    for (let i = 0; i < 12; i++) s.add(ball(0.28, 8, 6), '#c0b8b1', [Math.cos(i * 0.524) * 1.8, 0.05, Math.sin(i * 0.524) * 1.8], [1.2, 0.7, 1]);
    [[-0.4, 0.2, 1], [0.45, 0.4, 0.6], [0.8, -0.1, 0.6]].forEach(([x, z, k]) => s.at([x, 0.08, z], -0.6, k, () => s
      .add(ball(0.32, 12, 9), '#ffdf6b', [0, 0.18, 0], [1, 0.75, 1.3]).add(ball(0.22, 12, 9), '#ffdf6b', [0, 0.52, 0.3])
      .add(cone(0.08, 0.18, 8), '#f08a2e', [0, 0.5, 0.56], 1, [HALF, 0, 0])
      .add(ball(0.035, 6, 5), INK, [-0.12, 0.58, 0.46]).add(ball(0.035, 6, 5), INK, [0.12, 0.58, 0.46])));
  } },
  { name: 'colorful bunting', at: [0, 7.2], look: 2, blocks: [[-2.8, 7.2, 0.2], [2.8, 7.2, 0.2]], build: (s) => {
    for (const x of [-2.8, 2.8]) s.add(cyl(0.07, 0.09, 2.5, 8), '#8f6042', [x, 1.25, 0]);
    const c = ['#e0637a', '#ffd75e', '#6fc3cf', '#8cc46a', '#9b6bb8'];
    for (let i = 0; i < 11; i++) {
      const x = -2.5 + i * 0.5, y = 2.35 - 0.55 * (1 - (x / 2.8) ** 2);
      s.add(cone(0.2, 0.36, 3), c[i % 5], [x, y - 0.16, 0], [1, 1, 0.3], [Math.PI, 0, 0]).add(cyl(0.018, 0.018, 0.54, 5), '#fff0d2', [x, y, 0], 1, [0, 0, HALF - x * 0.07 * -2]);
    }
  } },
  { name: 'a golden acorn statue', at: [4.6, -9.9], blocks: [[4.6, -9.9, 1]], build: (s) => {
    s.add(cyl(0.7, 0.85, 0.7, 14), '#d8cfc4', [0, 0.35, 0]);
    acorn(s, [0, 0.85, 0], 2, true);
  } },
  { name: 'a tea table under a parasol', at: [8, 10], blocks: [[8, 10, 1.4]], build: (s) => {
    s.add(cyl(0.8, 0.8, 0.1, 20), '#ffffff', [0, 0.75, 0]).add(cyl(0.06, 0.06, 2.6, 8), '#8f6042', [0, 1.3, 0])
      .add(cone(1.6, 0.7, 8), '#ff9fb0', [0, 2.6, 0]).add(ball(0.1, 8, 6), '#ffffff', [0, 3, 0])
      .add(ball(0.2, 12, 9), '#6fc3cf', [0.35, 0.95, 0.3]).add(cyl(0.09, 0.07, 0.13, 10), '#ffd75e', [-0.35, 0.86, 0.35]);
    for (const x of [-1.15, 1.15]) s.add(cyl(0.3, 0.26, 0.45, 12), '#c98d57', [x, 0.23, 0.2]);
  } },
  { name: 'a ring of storybook mushrooms', at: [-9, 11], blocks: [[-9, 11, 1.7]], build: (s) => {
    [[0, 0, 1.5], [-1.1, 0.4, 0.9], [1, 0.5, 1], [0.5, 1.1, 0.6], [-0.6, 1.1, 0.7]].forEach(([x, z, k]) => s.at([x, 0, z], 0, k, () => {
      s.add(cyl(0.16, 0.22, 0.6, 10), '#fff6e2', [0, 0.3, 0]).add(dome(0.5), '#d9553f', [0, 0.52, 0], [1, 0.8, 1]);
      for (let i = 0; i < 5; i++) s.add(ball(0.08, 7, 5), '#ffffff', [Math.cos(i * 1.257) * 0.36, 0.76, Math.sin(i * 1.257) * 0.36], [1, 0.6, 1]);
    }));
  } },
  { name: 'a hot-air balloon', at: [9.8, -1.4], float: true, blocks: [[9.8, -1.4, 0.9]], build: (s) => {
    const c = ['#e0637a', '#fff0d2'];
    for (let i = 0; i < 10; i++) s.add(new T.SphereGeometry(1.5, 4, 14, (i / 10) * Math.PI * 2, Math.PI / 5), c[i % 2], [0, 4, 0], [1, 1.15, 1]);
    s.add(brick(0.85, 0.6, 0.85, 0.1), '#c98d57', [0, 1.1, 0]);
    for (const x of [-0.36, 0.36]) for (const z of [-0.36, 0.36]) s.add(cyl(0.02, 0.02, 1.4, 5), '#6d432d', [x * 1.15, 2, z * 1.15]);
  } },
];

export function windmillSails() {
  const s = new Shape().add(ball(0.18, 10, 8), '#8f6042');
  for (let i = 0; i < 4; i++) {
    const t = i * HALF;
    s.add(brick(0.4, 1.6, 0.07, 0.03), '#ffffff', [-Math.sin(t) * 1.05, Math.cos(t) * 1.05, 0], 1, [0, 0, t]);
  }
  return s.mesh();
}

export const waterMaterial = () => toonWith({ color: '#8fe0e0', transparent: true, opacity: 0.88 });
