// A dragon at its very biggest: long neck, great wings, golden armor, and an element all its own.
// Hatchlings and youngsters are made in dragon.js. This keeps their colors, horns and trinkets.
import * as T from '../vendor/three.min.js';
import { Shape, ball, dome, cyl, cone, ring } from './toon.js';
import { squirrel } from './models.js';
import { BABIES, RIDER, dragon, eyes, slab } from './dragon.js';

const HALF = Math.PI / 2, GOLD = '#ffc935', DARK = '#3b2622';
const mix = (a, b, k) => '#' + new T.Color(a).lerp(new T.Color(b), k).getHexString();

// A smooth line through the points, and a tapering tube around it: necks, tails and horns.
function along(points, k) {
  const n = points.length - 1, at = Math.min(n - 1, Math.floor(k * n)), t = k * n - at, P = (i) => points[Math.max(0, Math.min(n, i))];
  const [a, b, c, d] = [P(at - 1), P(at), P(at + 1), P(at + 2)];
  return new T.Vector3(...[0, 1, 2].map((i) => 0.5 * (2 * b[i] + (c[i] - a[i]) * t + (2 * a[i] - 5 * b[i] + 4 * c[i] - d[i]) * t * t + (3 * b[i] - a[i] - 3 * c[i] + d[i]) * t ** 3)));
}
function tube(points, radius, { steps = 14, sides = 10 } = {}) {
  const pos = [], nor = [], index = [], spots = Array.from({ length: steps + 1 }, (_, i) => along(points, i / steps));
  let side = null;
  spots.forEach((p, i) => {
    const way = spots[Math.min(steps, i + 1)].clone().sub(spots[Math.max(0, i - 1)]).normalize();
    side ??= new T.Vector3(1, 0, 0.01);
    side.addScaledVector(way, -side.dot(way)).normalize();
    const up = way.clone().cross(side), r = radius(i / steps);
    for (let k = 0; k <= sides; k++) {
      const a = (k / sides) * Math.PI * 2, n = side.clone().multiplyScalar(Math.cos(a)).addScaledVector(up, Math.sin(a));
      pos.push(p.x + n.x * r, p.y + n.y * r, p.z + n.z * r); nor.push(n.x, n.y, n.z);
      if (i < steps && k < sides) { const q = i * (sides + 1) + k; index.push(q, q + 1, q + sides + 1, q + 1, q + sides + 2, q + sides + 1); }
    }
  });
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute('normal', new T.BufferAttribute(new Float32Array(nor), 3));
  g.setIndex(index);
  return g;
}
const taper = (a, b) => (k) => a + (b - a) * k;

// Great curved horns. Each pair keeps the character of the little ones.
const HORNS = {
  curved: [[[0.17, 0.2, -0.08], [0.32, 0.46, -0.3], [0.44, 0.62, -0.66], [0.42, 0.98, -0.88]], 0.1],
  tall: [[[0.16, 0.22, -0.06], [0.28, 0.62, -0.26], [0.3, 1.02, -0.36], [0.44, 1.42, -0.3]], 0.1],
  stubby: [[[0.2, 0.18, -0.04], [0.46, 0.38, -0.2], [0.66, 0.12, -0.34], [0.6, -0.16, -0.12], [0.62, 0, 0.16]], 0.13],
};
function crownOfHorns(s, kind, c) {
  const pair = (path, r, color = c, tip = GOLD) => {
    for (const k of [-1, 1]) {
      const p = path.map(([x, y, z]) => [x * k, y, z]), end = [0.7, 0.8, 0.9, 1].map((q) => along(p, q).toArray());
      s.add(tube(p, taper(r, 0.012), { steps: 12, sides: 8 }), color, [0, 0, 0]);
      if (tip) s.add(tube(end, taper(r * 0.36 + 0.022, 0.008), { steps: 6, sides: 8 }), tip, [0, 0, 0]).add(ring(r * 0.98, 0.022, Math.PI * 2, 12), tip, along(p, 0.12).toArray(), 1, [1.1, k * 0.5, 0]);
    }
  };
  if (kind === 'leafy') { // antlers, in leaf
    pair([[0.14, 0.22, -0.06], [0.36, 0.56, -0.2], [0.42, 0.9, -0.22], [0.66, 1.2, -0.16]], 0.075, '#8a5a3c', null);
    pair([[0.34, 0.54, -0.2], [0.6, 0.66, -0.1], [0.78, 0.9, 0]], 0.05, '#8a5a3c', null);
    for (const k of [-1, 1]) for (const [x, y, z, r] of [[0.66, 1.22, -0.16, 0.5], [0.8, 0.94, 0, 0.9], [0.44, 0.94, -0.22, -0.4], [0.6, 0.72, -0.08, 1.3], [0.32, 0.56, -0.2, -0.6]]) s.add(ball(0.15, 8, 6), '#8fce5f', [k * x, y, z], [0.6, 1.3, 0.3], [0, 0, -k * r]);
  } else if (kind === 'one') {
    s.add(tube([[0, 0.24, 0.12], [0, 0.66, 0.26], [0, 1.16, 0.34]], taper(0.11, 0.01), { steps: 8, sides: 8 }), c, [0, 0, 0]);
    for (let i = 0; i < 4; i++) s.add(ring(0.1 - i * 0.02, 0.022, Math.PI * 2, 12), GOLD, along([[0, 0.24, 0.12], [0, 0.66, 0.26], [0, 1.16, 0.34]], 0.12 + i * 0.2).toArray(), 1, [HALF + 0.3, 0, 0]);
    pair([[0.2, 0.18, -0.1], [0.36, 0.34, -0.4], [0.36, 0.56, -0.66]], 0.075);
  } else {
    pair(...HORNS[kind]);
    pair([[0.26, 0.06, -0.14], [0.44, 0.12, -0.4], [0.5, 0.3, -0.6]], 0.06);
  }
}

// One great wing, hinged at the shoulder: an arm, a clawed wrist and four long webbed fingers.
function wing(side, color, bone, claw) {
  const s = new Shape(), tips = [[2.35, 0.75], [2.2, -0.08], [1.68, -0.62], [1.0, -0.86]], wrist = [0.86, 1.12];
  const edge = [[0.4, 0.62], [0, 0], [0.18, -0.62]]; // starting from the wrist, where all the fingers meet
  let last = edge[2];
  for (const tip of [...tips].reverse()) { // the web hangs in scallops between the fingers
    for (const k of [0.3, 0.6]) edge.push([last[0] + (tip[0] - last[0]) * k + (wrist[0] - tip[0]) * 0.17, last[1] + (tip[1] - last[1]) * k + (wrist[1] - tip[1]) * 0.17]);
    edge.push(last = tip);
  }
  edge.push([1.72, 1.12], wrist);
  s.add(slab(edge.map(([x, y]) => [x - wrist[0], y - wrist[1]]), 0.04), color, [...wrist, 0]);
  const flat = (points) => points.map(([x, y]) => [x, y, 0]);
  s.add(tube(flat([[0, 0], [0.44, 0.66], wrist]), taper(0.13, 0.085), { steps: 7, sides: 8 }), bone, [0, 0, 0]);
  for (const [x, y] of tips) s.add(tube(flat([wrist, [(wrist[0] + x) / 2 + 0.1, (wrist[1] + y) / 2 + 0.12], [x, y]]), taper(0.06, 0.014), { steps: 7, sides: 6 }), bone, [0, 0, 0]);
  s.add(ball(0.11, 9, 7), bone, [...wrist, 0]).add(cone(0.075, 0.36, 7), claw, [wrist[0] - 0.02, wrist[1] + 0.22, 0], 1, [0, 0, 0.15]);
  const g = new T.Group(), m = s.mesh();
  if (side < 0) m.rotation.y = Math.PI;
  g.add(m);
  g.userData.side = side;
  return g;
}

// What drifts around it, and what it breathes.
const ELEMENTS = {
  fire: ['#ff8a2e', '#ffd23d'], frost: ['#a9e6ff', '#ffffff'], storm: ['#ffe04f', '#fffbd0'], leaf: ['#8fd64f', '#d6f27a'], petal: ['#ff9fc6', '#ffe1ee'],
  water: ['#6fd3f2', '#d4f6ff'], stone: ['#c9b9ff', '#efe8ff'], star: ['#ffe28a', '#c6b0ff'], gold: ['#ffc935', '#fff0a8'],
};
const OWN = ['fire', 'water', 'petal', 'leaf', 'storm', 'fire', 'stone', 'star', 'water', 'fire', 'gold', 'water', 'frost', 'gold', 'leaf', 'star', 'petal', 'star', 'petal', 'leaf', 'stone', 'petal', 'star', 'gold'];
function mote(element) {
  if (element === 'fire') return new T.ConeGeometry(0.085, 0.24, 5);
  if (element === 'leaf' || element === 'petal') return new T.SphereGeometry(0.1, 6, 5).scale(0.6, 1.2, 0.25);
  if (element === 'water') return new T.SphereGeometry(0.085, 8, 6);
  if (element === 'storm') return new T.BoxGeometry(0.05, 0.28, 0.05);
  return new T.ConeGeometry(0.085, 0.22, 4);
}
const MOTES = 16;

export function epic(i, { rider = null } = {}) {
  const { skin, belly, wings, horns, extra, spots } = BABIES[i].look, element = OWN[i], [glow, bright] = ELEMENTS[element];
  const horn = '#fff0d2', deep = mix(skin, '#2a1f4a', 0.26), plate = mix(belly, GOLD, 0.16), spikes = wings;
  const root = new T.Group(), all = new T.Group();
  root.add(all);

  // Sitting tall, like a statue at a castle gate.
  const body = new Shape(), spine = [[0, 0.62, -0.72], [0, 0.95, -0.42], [0, 1.22, -0.02], [0, 1.6, 0.16], [0, 2.05, 0.1], [0, 2.42, 0.2]];
  const girth = (k) => (k < 0.4 ? 0.5 + Math.sin((k / 0.4) * Math.PI * 0.62) * 0.14 : 0.632 - 0.4 * Math.min(1, (k - 0.4) / 0.34) ** 0.8);
  body.add(tube(spine, girth, { steps: 20, sides: 14 }), skin, [0, 0, 0]).add(ball(0.5, 14, 10), skin, [0, 0.62, -0.7]);
  for (const k of [-1, 1]) {
    body.add(ball(0.46, 14, 10), skin, [k * 0.44, 0.52, -0.5], [0.8, 1.1, 1.15]).add(ball(0.2, 10, 8), skin, [k * 0.58, 0.15, -0.02], [0.95, 0.75, 1.6]);
    body.add(tube([[k * 0.36, 1.2, 0.12], [k * 0.46, 0.75, 0.3], [k * 0.4, 0.2, 0.42]], taper(0.27, 0.15), { steps: 7, sides: 10 }), skin, [0, 0, 0]).add(ball(0.2, 10, 8), skin, [k * 0.4, 0.14, 0.52], [1, 0.72, 1.35]);
    for (const t of [-0.11, 0, 0.11]) body.add(cone(0.05, 0.2, 7), horn, [k * 0.4 + t, 0.1, 0.82], 1, [HALF + 0.25, 0, 0]).add(cone(0.05, 0.18, 7), horn, [k * 0.58 + t, 0.1, 0.32], 1, [HALF + 0.25, 0, 0]);
    // Golden guards on the shoulders and forelegs.
    body.add(dome(0.33, 12), GOLD, [k * 0.47, 1.18, 0.08], [0.9, 0.8, 1.05], [0, 0, -k * 0.85]).add(cone(0.07, 0.24, 7), horn, [k * 0.76, 1.42, 0.08], 1, [0, 0, -k * 0.75]);
    body.add(cyl(0.245, 0.225, 0.22, 12), GOLD, [k * 0.425, 0.42, 0.385], 1, [-0.15, 0, 0]);
  }
  // Overlapping plates from throat to belly.
  for (let n = 0; n < 7; n++) {
    const k = 0.3 + n * 0.095, p = along(spine, k), q = along(spine, k + 0.02).sub(p).normalize(), r = girth(k);
    body.add(ball(1, 12, 7), n % 2 ? plate : belly, [0, p.y - q.z * r * 0.76, p.z + q.y * r * 0.76], [r * 0.72, 0.17, r * 0.4], [-0.25, 0, 0]);
  }
  body.add(ring(0.335, 0.075, Math.PI * 2, 20), GOLD, [0, 1.72, 0.13], [1, 1, 1], [HALF - 0.12, 0, 0]);
  if (spots) for (const [x, y, z, r] of [[0.52, 0.86, -0.5, 0.13], [-0.56, 0.72, -0.62, 0.11], [0.5, 0.98, -0.2, 0.1], [-0.52, 1, -0.24, 0.12], [0.26, 1.86, 0, 0.08], [-0.24, 2.05, 0.05, 0.08]]) body.add(ball(r, 9, 7), spots, [x, y, z]);
  // A crest of blades down the neck and back, leaving room for a saddle.
  for (let n = 0; n < 9; n++) {
    const k = 0.93 - n * 0.095, p = along(spine, k), q = along(spine, k + 0.02).sub(p).normalize(), r = girth(k), big = 0.2 + Math.sin((n / 8) * Math.PI) * 0.16;
    if (rider && k < 0.6 && k > 0.2) continue;
    body.add(cone(0.13, big * 1.9, 4), n % 2 ? deep : spikes, [0, p.y + q.z * (r + big * 0.5), p.z - q.y * (r + big * 0.5)], [0.4, 1, 1], [-1.15 + n * 0.09, 0, 0]);
  }
  if (rider) body.add(ball(0.36, 12, 8), '#b8453a', [0, 1.52, -0.42], [0.95, 0.34, 1.05], [-0.5, 0, 0]).add(ring(0.33, 0.04, Math.PI * 2, 18), GOLD, [0, 1.53, -0.42], [0.95, 1.05, 1], [HALF - 0.5, 0, 0]);
  all.add(body.mesh());

  const tail = new Shape(), curl = [[0, 0, 0.1], [0.12, -0.2, -0.5], [0.72, -0.34, -0.72], [1.22, -0.3, -0.3], [1.36, -0.06, 0.24], [1.28, 0.34, 0.5]];
  tail.add(tube(curl, taper(0.4, 0.06), { steps: 18, sides: 10 }), skin, [0, 0, 0]);
  for (let n = 1; n < 8; n++) { const k = 0.1 + n * 0.1, p = along(curl, k); tail.add(cone(0.1, 0.34 - n * 0.022, 4), n % 2 ? spikes : deep, [p.x, p.y + 0.5 - k * 0.38, p.z], [0.5, 1, 1], [-0.3, k * 2, 0]); }
  tail.add(cone(0.2, 0.62, 4), GOLD, [1.27, 0.66, 0.54], [1, 1, 0.35], [0.1, 0.5, -0.05]).add(cone(0.2, 0.26, 4), GOLD, [1.27, 0.26, 0.5], [1, 1, 0.35], [Math.PI, 0.5, 0]);
  const tailGroup = tail.mesh();
  tailGroup.position.set(0, 0.55, -0.82);
  all.add(tailGroup);

  const head = new Shape()
    .add(ball(0.36, 16, 12), skin, [0, 0.05, 0], [1.08, 0.95, 1.05])
    .add(ball(0.25, 14, 10), skin, [0, -0.03, 0.4], [1, 0.72, 1.3])
    .add(ball(0.21, 12, 9), belly, [0, -0.16, 0.36], [1, 0.5, 1.45]);
  for (const k of [-1, 1]) {
    head.add(ball(0.05, 8, 6), skin, [k * 0.11, 0.07, 0.65]).add(ball(0.022, 8, 6), DARK, [k * 0.12, 0.085, 0.692])
      .add(cone(0.036, 0.13, 6), '#ffffff', [k * 0.15, -0.17, 0.58], 1, [Math.PI, 0, 0])
      .add(tube([[k * 0.07, 0.19, 0.37], [k * 0.21, 0.3, 0.3], [k * 0.37, 0.34, 0.06]], taper(0.055, 0.02), { steps: 6, sides: 7 }), deep, [0, 0, 0]); // brows: brave, not cross
    for (const [y, l, a] of [[0.1, 0.46, 1.0], [-0.06, 0.4, 1.4], [-0.2, 0.3, 1.85]]) head.add(cone(0.1, l, 4), y > 0 ? deep : wings, [k * (0.34 + l * 0.32), y + Math.cos(a) * l * 0.3, -0.14], [0.8, 1, 0.45], [-0.45, 0, -k * a]);
  }
  crownOfHorns(head, horns, horn);
  if (extra === 'flower') for (const [x, y, z] of [[0.3, 0.26, 0.14], [-0.3, 0.26, 0.14], [0, 0.4, 0.08]]) { for (let n = 0; n < 5; n++) head.add(ball(0.06, 7, 5), '#ffffff', [x + Math.cos(n * 1.257) * 0.08, y + Math.sin(n * 1.257) * 0.08, z], [1, 1, 0.5]); head.add(ball(0.045, 7, 5), GOLD, [x, y, z + 0.04]); }
  if (extra === 'specs') { for (const k of [-1, 1]) head.add(ring(0.15, 0.02), GOLD, [k * 0.19, 0.12, 0.4]); head.add(cyl(0.016, 0.016, 0.09, 6), GOLD, [0, 0.14, 0.43], 1, [0, 0, HALF]); }
  if (extra === 'shell') head.add(dome(0.3, 14), '#fff6e2', [0, 0.22, -0.06], [1, 0.75, 1]).add(ring(0.3, 0.03, Math.PI * 2, 18), GOLD, [0, 0.23, -0.06], 1, [HALF, 0, 0]);
  if (extra === 'crown') { head.add(cyl(0.25, 0.22, 0.15, 14), GOLD, [0, 0.42, -0.02]); for (let n = 0; n < 7; n++) head.add(cone(0.06, 0.28, 6), GOLD, [Math.cos(n * 0.898) * 0.22, 0.6, -0.02 + Math.sin(n * 0.898) * 0.22]); head.add(ball(0.06, 8, 6), '#e0637a', [0, 0.43, 0.22]); }
  const headGroup = head.mesh();
  headGroup.position.set(0, 2.52, 0.3);
  headGroup.scale.setScalar(1.3);
  const eye = eyes(glow);
  eye.scale.setScalar(0.8);
  eye.position.set(0, 0.03, 0.03);
  headGroup.add(eye);
  all.add(headGroup);

  // The heartstone, the same light as its element. Its own material, so shade never dims it.
  const shine = new T.MeshBasicMaterial({ color: glow }), core = new T.MeshBasicMaterial({ color: bright });
  const gem = new T.Group();
  for (const [r, z, m] of [[0.17, 0, shine], [0.1, 0.09, core]]) { const g = new T.Mesh(new T.SphereGeometry(r, 4, 2), m); g.scale.set(0.9, 1.35, 0.5); g.position.z = z; gem.add(g); }
  gem.position.set(0, 1.5, 0.56);
  gem.rotation.x = -0.35;
  all.add(gem);

  const flaps = [-1, 1].map((k) => { const w = wing(k, wings, deep, horn); w.position.set(k * 0.3, 1.32, -0.3); w.scale.setScalar(1.05); all.add(w); return w; });
  if (rider) {
    const who = squirrel(rider);
    who.scale.setScalar(0.62);
    who.position.set(0, 1.5, -0.42);
    all.add(who);
  }

  const motes = new T.InstancedMesh(mote(element), new T.MeshBasicMaterial(), MOTES); // one drawing for all of them
  motes.frustumCulled = false;
  for (let n = 0; n < MOTES; n++) motes.setColorAt(n, new T.Color(n % 3 ? glow : bright));
  drift(motes, 0, 0);
  all.add(motes);
  root.userData = { head: headGroup, tail: tailGroup, eye, flaps, all, gem, motes, element, epic: true, height: 3.75, kind: 'dragon' };
  return root;
}

// Moves the motes. Mostly they circle it; while `breath` runs from 1 to 0, they pour from its mouth.
const m = new T.Object3D();
export function drift(motes, t, breath) {
  for (let n = 0; n < MOTES; n++) {
    const a = n * 2.4 + t * 0.5, out = 1.15 + (n % 4) * 0.17, rise = (t * 0.16 + n * 0.29) % 1;
    m.position.set(Math.cos(a) * out, 0.2 + rise * 2.7, Math.sin(a) * out * 0.9);
    let size = Math.sin(rise * Math.PI);
    if (breath > 0) {
      const k = ((1 - breath) * 3 + n / MOTES) % 1, wide = k * 0.42;
      m.position.set(Math.cos(n * 2.4) * wide, 2.44 - k * 0.5 + Math.sin(n * 2.4) * wide, 1.12 + k * 1.7);
      size = (0.7 + k * 1.9) * Math.min(1, breath * 5, (1 - breath) * 8);
    }
    m.scale.setScalar(Math.max(0.01, size));
    m.rotation.set(0, a * 2, breath > 0 ? 0 : Math.sin(a * 3) * 0.4);
    m.updateMatrix();
    motes.setMatrixAt(n, m.matrix);
  }
  motes.instanceMatrix.needsUpdate = true;
}

export const baby = (i, stage = 0) => (stage === 2 ? epic(i) : dragon({ ...BABIES[i].look, stage }));
export const grownMount = (i) => epic(i, { rider: RIDER });
