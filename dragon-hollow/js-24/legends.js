// The six legendary dragons. Each has a body plan nobody else has, colors that blend, and light of its own.
import * as T from '../vendor/three.min.js';
import { Shape, ball, cyl, cone, ring, brick } from './toon.js';
import { squirrel } from './models.js';
import { dragon, eyes, slab } from './dragon.js';
import { along, tube, taper } from './curves.js';

const HALF = Math.PI / 2, TAU = Math.PI * 2, INK = '#2b1d33', GOLD = '#ffc935';
const lit = new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide });
const veil = new T.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: T.DoubleSide });

// Blends through any number of colors.
const blend = (...list) => {
  const c = list.map((x) => new T.Color(x)), out = new T.Color();
  return (k) => { const at = Math.max(0, Math.min(0.9999, k)) * (c.length - 1), i = Math.floor(at); return out.copy(c[i]).lerp(c[i + 1], at - i); };
};
// The same builder as everything else, but a color can also be a function of the place: (x, y, z, normal, vertex) => Color.
class Painted extends Shape {
  add(geo, color, ...rest) {
    super.add(geo, typeof color === 'function' ? '#ffffff' : color, ...rest);
    if (typeof color === 'function') this.parts.at(-1)[2] = color;
    return this;
  }
  geometry() {
    const jobs = [];
    let at = 0;
    for (const [g, , paint] of this.parts) { const n = g.attributes.position.count; if (paint) jobs.push([at, n, paint]); at += n; }
    const out = super.geometry(), { position: p, normal: q, color: c } = out.attributes, n = new T.Vector3();
    for (const [from, count, paint] of jobs) for (let i = 0; i < count; i++) {
      const v = from + i, k = paint(p.getX(v), p.getY(v), p.getZ(v), n.fromBufferAttribute(q, v), i);
      c.setXYZ(v, k.r, k.g, k.b);
    }
    return out;
  }
  glow(material = lit) { return new T.Mesh(this.geometry(), material); }
}
const high = (from, to, ...colors) => { const b = blend(...colors); return (x, y) => b((y - from) / (to - from)); };
const out = (cx, cy, r, ...colors) => { const b = blend(...colors); return (x, y) => b(Math.hypot(x - cx, y - cy) / r); };
// Along a tube, with an underside of its own if there is one.
const down = (sides, steps, colors, under = null, edge = 0.45) => {
  const b = blend(...colors), u = under && blend(...[under].flat(), [under].flat().at(-1));
  return (x, y, z, n, i) => { const k = Math.floor(i / (sides + 1)) / steps; return u && under && n.z * 0.8 - n.y * 0.6 > edge ? u(k) : b(k); };
};
// A soft round light: bright in the middle, gone at the edge.
function halo(r, color, strength = 0.8) {
  const g = new T.CircleGeometry(r, 40), n = g.attributes.position.count, c = new T.Color(color), a = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b, i ? 0 : strength], i * 4);
  g.setAttribute('color', new T.BufferAttribute(a, 4));
  return new T.Mesh(g, veil);
}
// A feather from the origin up the y axis.
const feather = (long, wide, thick = 0.035) => slab([[wide * 0.5, long * 0.2], [wide * 0.62, long * 0.55], [wide * 0.42, long * 0.84], [0, long], [-wide * 0.42, long * 0.84], [-wide * 0.62, long * 0.55], [-wide * 0.5, long * 0.2], [0, 0]], thick);
const shard = (r, long, sides = 5) => { const g = new T.CylinderGeometry(0, r, long * 0.72, sides, 1), h = new T.CylinderGeometry(r, r * 0.35, long * 0.28, sides, 1); g.translate(0, long * 0.64, 0); h.translate(0, long * 0.14, 0); return [g, h]; };
// Flat facets instead of a smooth surface, for rock.
const facets = (geo) => { const g = geo.toNonIndexed(); g.setIndex([...Array(g.attributes.position.count).keys()]); g.computeVertexNormals(); return g; };
const boulder = (r) => facets(new T.SphereGeometry(r, 6, 4));
// A crescent moon, `thick` deep, opening toward +x.
function crescent(thick) {
  const v = [], ix = [], n = 30, z = thick / 2;
  for (let i = 0; i <= n; i++) {
    const a = 0.9 + (i / n) * (TAU - 1.8), b = 1.2 + (i / n) * (TAU - 2.4), o = [Math.cos(a) * 1.5, Math.sin(a) * 1.5], q = i % n ? [0.49 + Math.cos(b) * 1.2, Math.sin(b) * 1.26] : o;
    v.push(...o, z, ...q, z, ...o, -z, ...q, -z);
    if (i) { const k = i * 4, j = k - 4; ix.push(j, k, j + 1, j + 1, k, k + 1, j + 2, j + 3, k + 2, j + 3, k + 3, k + 2, j, j + 2, k, j + 2, k + 2, k, j + 1, k + 1, j + 3, j + 3, k + 1, k + 3); }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(new Float32Array(v), 3));
  g.setIndex(ix);
  g.computeVertexNormals();
  return g;
}
const crystal = (s, color, r, long, p, turn, sides) => shard(r, long, sides).forEach((g) => s.add(g, color, p, 1, turn));
const spark = (r) => slab([...Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4, d = i % 2 ? r * 0.34 : r; return [Math.cos(a) * d, Math.sin(a) * d]; }), [r, 0], [0, 0]], 0.03);

function limb(s, points, r, color, claw, { paw = 0.2, toes = 3 } = {}) {
  s.add(tube(points, taper(...r), { steps: 9, sides: 10 }), color, [0, 0, 0]);
  const [x, y, z] = points.at(-1);
  s.add(ball(paw, 10, 8), color, [x, y, z + paw * 0.45], [1.05, 0.72, 1.4]);
  for (let i = 0; i < toes; i++) s.add(cone(paw * 0.27, paw * 1.15, 6), claw, [x + (i - (toes - 1) / 2) * paw * 0.62, y - paw * 0.16, z + paw * 1.95], 1, [HALF + 0.3, 0, 0]);
}

// A noble head: long muzzle, strong brow, swept cheeks. Horns and crests are added by each dragon.
function skull(s, skin, jaw, brow, { snout = 1, fangs = '#ffffff', gentle = false } = {}) {
  s.add(ball(0.36, 16, 12), skin, [0, 0.05, 0], [1.02, 0.92, 1.1])
    .add(tube([[0, 0.02, 0.1], [0, 0, 0.42 * snout], [0, -0.03, 0.8 * snout]], (k) => 0.29 - k * 0.12, { steps: 6, sides: 12 }), skin, [0, 0, 0], [1.02, 0.85, 1])
    .add(ball(0.17, 12, 9), skin, [0, -0.035, 0.78 * snout], [1.12, 0.72, 0.85])
    .add(tube([[0, -0.18, 0], [0, -0.2, 0.36 * snout], [0, -0.17, 0.76 * snout]], (k) => 0.21 - k * 0.09, { steps: 5, sides: 10 }), jaw, [0, 0, 0], [1.05, 0.8, 1])
    .add(ball(0.11, 10, 7), jaw, [0, -0.14, 0.76 * snout], [1.1, 0.75, 1]);
  for (const k of [-1, 1]) {
    s.add(ball(0.034, 8, 6), INK, [k * 0.098, 0.028, 0.885 * snout], [1.1, 0.5, 0.55], [0.3, k * 0.5, k * 0.45])
      .add(cone(0.032, 0.14, 6), fangs, [k * 0.13, -0.17, 0.74 * snout], 1, [Math.PI, 0, 0])
      .add(tube(gentle ? [[k * 0.09, 0.37, 0.34], [k * 0.23, 0.41, 0.29], [k * 0.36, 0.33, 0.16]] : [[k * 0.07, 0.2, 0.43], [k * 0.22, 0.35, 0.31], [k * 0.4, 0.44, 0.0]], (q) => 0.068 - q * 0.05, { steps: 6, sides: 7 }), brow, [0, 0, 0]);
  }
}
const pairs = (fn) => { for (const k of [-1, 1]) fn(k, (points) => points.map(([x, y, z]) => [x * k, y, z])); };
const stare = (iris, head, scale = 0.8) => { const e = eyes(iris); const g = new T.Group(); g.add(e); g.scale.setScalar(scale); g.position.set(0, 0.03, 0.05); head.add(g); return e; }; // blinking changes the inner one
const heart = (color, bright, r = 0.17) => {
  const s = new Painted().add(new T.SphereGeometry(r, 4, 2), color, [0, 0, 0], [0.9, 1.35, 0.5]).add(new T.SphereGeometry(r * 0.6, 4, 2), bright, [0, 0, r * 0.52], [0.9, 1.35, 0.5]);
  return s.glow();
};
const place = (o, p, r = [0, 0, 0], s = 1) => { o.position.set(...p); o.rotation.set(...r); o.scale.setScalar(s); return o; };
const mirrored = (side, build) => { const g = new T.Group(), m = build(); if (side < 0) m.rotation.y = Math.PI; g.add(m); g.userData.side = side; return g; };

// ---------- 1. The sun dragon: rearing up on feathered wings of fire, with the sun itself behind it ----------
function sun(rider) {
  const all = new T.Group(), s = new Painted(), skin = high(0, 3.6, '#ff8a1f', '#ffc23a', '#fff0b0', '#fffaf0'), claw = '#fffdf2';
  const spine = [[0, 0.95, -0.5], [0, 1.15, -0.25], [0, 1.65, 0.05], [0, 2.15, 0.12], [0, 2.7, -0.04], [0, 3.2, 0.02], [0, 3.42, 0.2]];
  const girth = (k) => (k < 0.42 ? 0.42 + Math.sin(k / 0.42 * Math.PI * 0.7) * 0.11 : 0.51 - 0.37 * Math.min(1, (k - 0.42) / 0.33) ** 0.8);
  s.add(tube(spine, girth, { steps: 22, sides: 14 }), skin, [0, 0, 0]).add(ball(0.46, 14, 10), skin, [0, 0.92, -0.5]);
  pairs((k, m) => {
    s.add(ball(0.42, 13, 10), skin, [k * 0.36, 0.86, -0.32], [0.78, 1.15, 1.1]);
    limb(s, m([[0.42, 0.85, -0.2], [0.5, 0.5, 0.08], [0.46, 0.34, -0.2], [0.48, 0.14, 0.05]]), [0.27, 0.13], skin, claw);
    s.add(tube(m([[0.4, 2.0, 0.1], [0.78, 1.72, 0.3], [0.62, 1.5, 0.78], [0.32, 1.52, 1.08]]), taper(0.17, 0.09), { steps: 9, sides: 9 }), skin, [0, 0, 0]).add(ball(0.13, 9, 7), skin, [k * 0.29, 1.5, 1.12], [0.9, 0.8, 1.2]);
    for (let i = 0; i < 3; i++) s.add(cone(0.035, 0.17, 6), claw, [k * (0.22 - i * 0.02), 1.45 + i * 0.08, 1.28 - i * 0.02], 1, [HALF, 0, k * 0.7]);
    s.add(cyl(0.2, 0.17, 0.2, 12), GOLD, [k * 0.49, 0.36, -0.16], 1, [-0.9, 0, 0]).add(cyl(0.165, 0.145, 0.2, 12), GOLD, [k * 0.66, 1.53, 0.66], 1, [1.3, 0, k * 0.4]);
    // Shoulders of layered feathers.
    for (let i = 0; i < 5; i++) s.add(feather(0.62 - i * 0.05, 0.26), high(1.6, 2.4, '#ff5a1f', '#ffb52e'), [k * (0.36 + i * 0.035), 2.28 - i * 0.05, 0.24 - i * 0.11], 1, [0, -k * i * 0.35, k * (Math.PI + 0.55)]);
  });
  // A breast of overlapping feathers, white at the throat and gold below.
  for (let row = 7; row >= 0; row--) for (let i = -2; i <= 2; i++) { const k = 0.68 - row * 0.066, p = along(spine, k), g = girth(k), a = (i + (row % 2) * 0.5 - 0.25) * 0.42; s.add(feather(0.42, 0.27), high(p.y - 0.42, p.y, '#ff8a1f', '#ffd257', '#fffbe6'), [Math.sin(a) * g * 0.98, p.y + 0.05, p.z + Math.cos(a) * g * 0.98], 1, [Math.PI + 0.13, -a, 0]); }
  // A mane of flames down the neck.
  for (let row = 0; row < 3; row++) for (let n = 0; n < (rider ? 6 : 9); n++) { const k = 0.97 - n * 0.065, p = along(spine, k), r = girth(k), a = (row - 1) * 0.75, big = 0.5 + Math.sin(n / 8 * Math.PI) * 0.35 - Math.abs(row - 1) * 0.08; s.add(feather(big, 0.24), out(p.x, p.y, 1, '#e8321f', '#ff8a1f', '#ffe04f'), [Math.sin(a) * r * 0.8, p.y, p.z - Math.cos(a) * r * 0.7], 1, [-0.75 - n * 0.09, -a, 0, 'YXZ']); }
  s.add(ring(0.37, 0.075, TAU, 22), GOLD, [0, 2.5, 0.03], 1, [HALF + 0.3, 0, 0]);
  for (let i = -3; i <= 3; i++) s.add(cone(0.075, 0.34 - Math.abs(i) * 0.04, 4), GOLD, [Math.sin(i * 0.42) * 0.4, 2.31, 0.06 + Math.cos(i * 0.42) * 0.42], [1, 1, 0.5], [Math.PI - 0.35, i * 0.42, 0]);
  all.add(s.mesh());

  // Tail plumes, like a phoenix's, each with a little sun at the end.
  const t = new Painted(), eyesOf = new Painted();
  [[-1.5, 0.5], [-0.8, 1.05], [0, 1.3], [0.8, 1.05], [1.5, 0.5]].forEach(([x, y], i) => {
    const path = [[0, 0, 0.1], [x * 0.25, -0.35, -0.45], [x * 0.75, -0.5, -1], [x * 1.15, -0.2 + y * 0.2, -1.35], [x * 1.45, y * 0.7, -1.4]], end = along(path, 1), tilt = -Math.atan2(end.x - along(path, 0.9).x, end.y - along(path, 0.9).y);
    t.add(tube(path, taper(i === 2 ? 0.34 : 0.2, 0.045), { steps: 12, sides: 8 }), down(8, 12, ['#ffb52e', '#ff7a1f', '#e8321f']), [0, 0, 0]);
    for (let n = 0; n < 5; n++) for (const k of [-1, 1]) { const p = along(path, 0.55 + n * 0.1); t.add(feather(0.42 + n * 0.04, 0.17), out(p.x, p.y, 0.5, '#e8321f', '#ffb52e', '#ffe98a'), p.toArray(), 1, [-0.2, 0, tilt - k * 0.85]); }
    t.add(feather(0.95, 0.62, 0.05), out(end.x, end.y, 0.95, '#e8321f', '#ff7a1f', '#ffd23d', '#fff3b8'), end.toArray(), 1, [0, 0, tilt]);
    for (const [r, z, c] of [[0.17, 0.04, '#fff6c9'], [0.1, 0.06, '#ff5a1f']]) eyesOf.add(cyl(r, r, 0.02, 14), c, [end.x - Math.sin(tilt) * 0.5, end.y + Math.cos(tilt) * 0.5, end.z + z], 1, [HALF, 0, 0]);
  });
  const tail = t.mesh(); tail.add(eyesOf.glow()); place(tail, [0, 0.9, -0.75]); all.add(tail);

  const flaps = [-1, 1].map((side) => {
    const w = mirrored(side, () => {
      const f = new Painted(), arm = [[0, 0, 0], [0.55, 0.5, 0], [0.95, 1.15, 0], [1.35, 1.75, 0]], layer = (n, long, short, wide, z, colors, spread = 1) => {
        for (let i = 0; i < n; i++) {
          const k = i / (n - 1), p = along(arm, k), l = short + (long - short) * k ** 0.8, a = -2.55 + (k ** 1.25) * 2.05 * spread;
          for (const d of z ? [-z, z] : [0]) f.add(feather(l, wide), out(p.x, p.y, l, ...colors), [p.x, p.y, d + (i % 2) * 0.014], 1, [0, 0, a]);
        }
      };
      layer(15, 2.35, 1.35, 0.36, 0, ['#ffd23d', '#ffa826', '#ff6a1f', '#e8321f', '#a8123a']);
      layer(12, 1.4, 0.85, 0.32, 0.045, ['#fff3b8', '#ffd84f', '#ffa21f', '#ff6a1f']);
      layer(10, 0.75, 0.5, 0.28, 0.085, ['#fffbe6', '#fff3b8', '#ffd23d']);
      f.add(tube(arm, taper(0.16, 0.09), { steps: 9, sides: 9 }), '#fff0b8', [0, 0, 0]).add(cone(0.075, 0.36, 7), GOLD, [1.42, 1.98, 0], 1, [0, 0, -0.35]).add(ring(0.13, 0.04, TAU, 14), GOLD, [0.95, 1.15, 0], 1, [HALF, 0.55, 0]);
      return f.mesh();
    });
    place(w, [side * 0.28, 2.1, -0.18]); all.add(w); return w;
  });

  const h = new Painted(), face = high(-0.3, 0.5, '#ffe28a', '#fffaf0'); skull(h, face, '#fff3cf', '#ff8a1f');
  for (let i = 0; i < 7; i++) { const a = (i - 3) * 0.36; h.add(feather(0.95 - Math.abs(i - 3) * 0.12, 0.24), out(0, 0.2, 1.1, '#e8321f', '#ff8a1f', '#ffe04f', '#fffbe0'), [Math.sin(a) * 0.2, 0.28, -0.06 - Math.abs(i - 3) * 0.04], 1, [-0.5, 0, -a]); }
  pairs((k, m) => {
    h.add(tube(m([[0.2, 0.22, -0.08], [0.42, 0.42, -0.32], [0.62, 0.8, -0.38], [0.6, 1.2, -0.2]]), taper(0.085, 0.012), { steps: 12, sides: 8 }), down(8, 12, ['#e09a1f', GOLD, '#fff6c9']), [0, 0, 0]);
    for (const [y, l, a] of [[0.08, 0.6, 1.05], [-0.06, 0.52, 1.45], [-0.18, 0.4, 1.9]]) h.add(feather(l, 0.2), out(k * 0.3, y, l, '#ff5a1f', '#ffd23d'), [k * 0.28, y, -0.12], 1, [-0.4, 0, -k * a]);
  });
  h.add(new T.SphereGeometry(0.085, 4, 2), '#e8321f', [0, 0.36, 0.27], [0.8, 1.4, 0.5]);
  const head = place(h.mesh(), [0, 3.5, 0.24], [0.08, 0, 0], 1.12); const eye = stare('#ff7a1f', head); all.add(head);

  // The sun behind, turning slowly, and the small one it holds.
  const disc = new Painted(), wheel = new T.Group();
  disc.add(ring(1.5, 0.07, TAU, 56), '#ffd23d', [0, 0, 0]).add(ring(1.28, 0.03, TAU, 48), '#fff3b8', [0, 0, 0]);
  for (let i = 0; i < 24; i++) { const a = i * TAU / 24, l = i % 2 ? 0.36 : i % 4 ? 0.62 : 0.95; disc.add(cone(0.12, l, 4), out(0, 0, 2.6, '#fff3b8', '#ffe04f', '#ffb52e', '#ff7a1f'), [Math.cos(a) * (1.62 + l / 2), Math.sin(a) * (1.62 + l / 2), 0], [1, 1, 0.35], [0, 0, a - HALF]); }
  wheel.add(disc.glow()); all.add(place(wheel, [0, 3.25, -0.62]), place(halo(3.1, '#ffe48a', 0.95), [0, 3.25, -0.72]));
  const gem = new T.Group(); gem.add(new Painted().add(ball(0.23, 14, 10), '#fff6c9').add(ring(0.33, 0.022, TAU, 24), '#ffb52e', [0, 0, 0], 1, [1.1, 0.4, 0]).glow(), place(halo(0.75, '#ffe04f', 0.9), [0, 0, 0.02])); all.add(place(gem, [0, 1.72, 1.32]));
  return { all, head, tail, eye, flaps, gem, mouth: [0, 3.45, 1.15], wide: 1.6, seat: [-0.6, 2.28, 0.12], fold: 0.42, height: 5, tick: (t) => { wheel.rotation.z = t * 0.15; } };
}

// ---------- 2. The moon serpent: no wings, a long body of night sky wound around a crescent moon ----------
function moon() {
  const all = new T.Group(), s = new Painted(), sides = 12, steps = 96, points = [];
  points.push([2.15, 3.3, -0.9], [2.55, 2.55, -0.75], [2.35, 1.65, -0.35], [1.5, 0.95, 0.25], [0.2, 0.72, 0.6], [-1.15, 0.85, 0.5], [-1.95, 1.5, 0.15], [-1.75, 2.3, -0.05], [-0.75, 2.5, 0.2], [0.35, 2.3, 0.5], [1.15, 2.6, 0.45], [1.2, 3.3, 0.15], [0.65, 3.85, -0.05], [0.1, 4.2, 0.12], [0, 4.2, 0.6]);
  const girth = (k) => (k < 0.35 ? 0.06 + k * 0.92 : 0.382 - Math.max(0, k - 0.62) * 0.36);
  // Its back is always up, or away from us where it climbs, so its pale belly shows on the bends.
  const way = (k) => along(points, Math.min(1, k + 0.01)).sub(along(points, Math.max(0, k - 0.01))).normalize(), square = (u, k) => { const q = way(k); return u.addScaledVector(q, -q.dot(u)).normalize(); };
  const rough = Array.from({ length: steps + 1 }, (_, i) => square(new T.Vector3(0, 1, -0.62), i / steps));
  const backs = rough.map((_, i) => { const u = new T.Vector3(); for (let j = -7; j <= 7; j++) u.add(rough[Math.max(0, Math.min(steps, i + j))]); return square(u, i / steps); }), back = (k) => square(backs[Math.round(k * steps)].clone(), k);
  const sky = blend('#7ffff0', '#4aa0f8', '#5a4fe0', '#3a2a9f', '#2c2070', '#4b38b8'), pale = blend('#e8fff8', '#c3d4ff', '#e6d4ff', '#fff0ff');
  s.add(tube(points, girth, { steps, sides }), (x, y, z, n, i) => { const at = Math.floor(i / (sides + 1)), k = at / steps; return n.dot(backs[at]) < -0.6 ? pale(k).multiplyScalar(at % 3 ? 1 : 0.8) : sky(k); }, [0, 0, 0]);
  // A mane of blue fire the whole way down.
  for (let n = 0; n < 66; n++) {
    const k = 0.03 + n * 0.0143, p = along(points, k), q = way(k), up = back(k), r = girth(k), big = 0.3 + r * 0.75 + (n % 2) * 0.13 + Math.max(0, k - 0.82) * 1.6;
    const g = feather(big, 0.2), lean = up.clone().addScaledVector(q, -1.0).normalize(), across = q.clone().cross(up).normalize();
    g.applyMatrix4(new T.Matrix4().makeBasis(lean.clone().cross(across), lean, across));
    s.add(g, out(p.x, p.y, 0.85, '#2f8ff8', '#5fe0ff', '#e8ffff'), p.addScaledVector(up, r * 0.72).toArray());
  }
  // Four little legs with silver claws.
  for (const [k, side] of [[0.3, 1], [0.36, -1], [0.71, 1], [0.76, -1]]) {
    const p = along(points, k), a = new T.Vector3(side * 0.35, -0.15, 1), b = p.clone().addScaledVector(a, 0.36).add(new T.Vector3(0, -0.12, 0)), c = b.clone().addScaledVector(a, 0.25).add(new T.Vector3(0, -0.3, 0.1));
    s.add(tube([p.toArray(), b.toArray(), c.toArray()], taper(0.17, 0.08), { steps: 7, sides: 8 }), sky(k).getStyle(), [0, 0, 0]).add(ball(0.11, 9, 7), sky(k).getStyle(), c.toArray());
    for (let i = -1; i < 3; i++) s.add(cone(0.036, 0.22, 6), '#f0f4ff', [c.x + a.x * 0.12 + i * 0.07 - 0.03, c.y - 0.09, c.z + a.z * 0.12], 1, [Math.PI - 0.5, 0, i * 0.25]);
  }
  // Clouds to rest on.
  for (let i = 0; i < 15; i++) { const a = i * 2.4, r = 0.5 + (i % 5) * 0.33; s.add(ball(0.42 - (i % 3) * 0.07, 10, 8), high(-0.1, 0.6, '#a99cf0', '#e9e2ff', '#ffffff'), [Math.cos(a) * r * 1.25, 0.17, Math.sin(a) * r * 0.85], [1.35, 0.72, 1.1]); }
  all.add(s.mesh());

  const tailShape = new Painted();
  for (let i = -2; i <= 2; i++) tailShape.add(feather(1.05 - Math.abs(i) * 0.17, 0.3), out(0, 0, 1.05, '#4a8af0', '#5ff0e0', '#f0ffff'), [0, 0, i * 0.03], 1, [0, 0, -0.45 - i * 0.42]);
  const tail = place(tailShape.mesh(), [2.15, 3.2, -0.9], [0, 0, 0.55], 1.15); all.add(tail);

  // The moon and its stars.
  const m = new Painted();
  m.add(crescent(0.3), high(-1.5, 1.5, '#ffbe4a', '#ffd970', '#ffeeb0'));
  for (const [x, y, r] of [[-1.05, 0.5, 0.13], [-1.18, -0.25, 0.09], [-0.75, -0.95, 0.12]]) m.add(cyl(r, r, 0.03, 14), '#f7bd55', [x, y, 0.16], 1, [HALF, 0, 0]);
  const orb = new T.Group(); orb.add(m.glow(), place(halo(2.7, '#ffe9b0', 0.42), [-0.2, 0, -0.2])); all.add(place(orb, [0.1, 2.75, -0.75], [0, 0, 0.45], 1.5));
  const st = new Painted();
  for (let i = 0; i < 38; i++) { const k = 0.16 + i * 0.021, p = along(points, k), q = way(k), up = back(k), side = up.clone().cross(q).multiplyScalar(-1), a = ((i * 7) % 5) * 0.27 - 0.25, o = side.multiplyScalar(Math.sign(side.z) * Math.cos(a)).addScaledVector(up, Math.sin(a)).normalize(), r = girth(k) * 1.03; st.add(spark(0.05 + (i % 3) * 0.035), i % 4 ? '#ffffff' : '#ffe98a', p.addScaledVector(o, r).toArray(), 1, [-Math.asin(o.y), Math.atan2(o.x, o.z), i, 'YXZ']); }
  all.add(st.glow());
  const around = new Painted(), ringOf = new T.Group();
  for (let i = 0; i < 11; i++) { const a = i * TAU / 11; around.add(spark(0.13 + (i % 3) * 0.07), i % 2 ? '#fff0a8' : '#ffffff', [Math.cos(a) * 2.9, Math.sin(a) * 2.7, (i % 3) * 0.2 - 0.4], 1, [0, 0, a]); }
  ringOf.add(around.glow()); all.add(place(ringOf, [0.1, 2.9, -0.9]));

  const h = new Painted(), skin = high(-0.25, 0.45, '#5a4fd8', '#3a2f9f'); skull(h, skin, '#ecdcff', '#8ff0ff', { snout: 1.12 });
  const silver = ['#8f9fd8', '#dfe8ff', '#ffffff'];
  pairs((k, m2) => {
    h.add(tube(m2([[0.16, 0.25, -0.08], [0.34, 0.62, -0.34], [0.42, 1.02, -0.36], [0.78, 1.42, -0.3]]), taper(0.075, 0.014), { steps: 12, sides: 7 }), down(7, 12, silver), [0, 0, 0]);
    for (const path of [[[0.35, 0.64, -0.34], [0.6, 0.82, -0.2], [0.86, 0.9, -0.05]], [[0.42, 1.02, -0.36], [0.34, 1.26, -0.38], [0.36, 1.54, -0.3]]]) h.add(tube(m2(path), taper(0.05, 0.01), { steps: 7, sides: 6 }), down(6, 7, silver), [0, 0, 0]);
    // Long whiskers that trail in the air.
    h.add(tube(m2([[0.14, 0, 0.84], [0.5, -0.1, 0.98], [0.86, 0.12, 0.72], [1.12, -0.06, 0.4], [1.42, 0.12, 0.2]]), taper(0.035, 0.008), { steps: 14, sides: 6 }), down(6, 14, ['#8ff0ff', '#ffffff']), [0, 0, 0]);
    for (let i = 0; i < 5; i++) h.add(feather(0.78 - i * 0.07, 0.22), out(0, 0, 1.05, '#3fb0ff', '#7ff0f0', '#f0ffff'), [k * 0.26, 0.2 - i * 0.1, -0.12], 1, [-0.45, 0, -k * (0.75 + i * 0.36)]);
  });
  for (let i = 0; i < 3; i++) h.add(cone(0.07, 0.36 - i * 0.05, 6), '#c9f6ff', [(i - 1) * 0.1, -0.36, 0.56 - Math.abs(i - 1) * 0.08], 1, [Math.PI + 0.2, 0, (i - 1) * 0.3]);
  const head = place(h.mesh(), [0, 4.1, 0.62], [0.16, 0, 0], 1.18), eye = stare('#ffe28a', head); all.add(head);
  const mark = new T.Mesh(crescent(0.4), new T.MeshBasicMaterial({ color: '#fff3c9' })); head.add(place(mark, [0, 0.33, 0.29], [-0.75, 0, 1.57], 0.07));
  const gem = new T.Group(); gem.add(new Painted().add(ball(0.24, 14, 10), high(-0.2, 0.2, '#ffd0f0', '#ffffff')).glow(), halo(0.65, '#ffffff', 0.85)); all.add(place(gem, [0.1, 3.05, 1.25]));
  return { all, head, tail, eye, flaps: [], gem, mouth: [0, 3.95, 1.6], wide: 1.8, seat: [-1.35, 2.5, 0.12], fold: 0, height: 5.4, tick: (t) => { ringOf.rotation.z = t * 0.08; } };
}

// ---------- 3. The winter queen: four wings of ice, standing on a peak of crystal ----------
function winter(rider) {
  const all = new T.Group(), s = new Painted(), base = 0.62, skin = high(base, 4, '#7cc4f2', '#bfe6fb', '#f4fcff', '#ffffff'), claw = '#4a9fe0', ice = ['#2f6fd8', '#4fb4f0', '#a5ecff', '#ffffff'];
  if (!rider) for (const [x, z, r, l, a, b] of [[0, 0.1, 0.95, 0.95, 0, 0], [1.05, -0.2, 0.4, 1.5, -0.1, -0.42], [-1.1, -0.1, 0.42, 1.35, 0, 0.45], [0.75, 0.75, 0.28, 0.85, 0.5, -0.4], [-0.7, 0.8, 0.26, 0.8, 0.5, 0.4], [1.45, 0.35, 0.22, 0.85, 0.2, -0.6], [-1.5, 0.35, 0.22, 0.8, 0.2, 0.6], [0.3, -1, 0.4, 1.3, -0.5, -0.1], [-0.6, -1, 0.35, 1.1, -0.5, 0.25]]) {
    if (r > 0.9) s.add(cyl(1.02, 1.4, 0.62, 8), high(0, 0.62, '#2f6fd8', '#a5ecff'), [x, 0.31, z]); else crystal(s, high(0, l, ...ice), r, l, [x, 0, z], [a, 0, b], 6);
  }
  const spine = [[0, 1.55, -0.95], [0, 1.72, -0.5], [0, 1.72, -0.05], [0, 2.02, 0.36], [0, 2.6, 0.42], [0, 3.15, 0.2], [0, 3.62, 0.16], [0, 3.85, 0.4]];
  const girth = (k) => (k < 0.45 ? 0.36 + Math.sin(k / 0.45 * Math.PI) * 0.09 + k * 0.1 : 0.405 - 0.24 * Math.min(1, (k - 0.45) / 0.3) ** 0.85);
  s.add(tube(spine, girth, { steps: 24, sides: 14 }), skin, [0, 0, 0]).add(ball(0.37, 13, 10), skin, [0, 1.55, -0.95]);
  pairs((k, m) => {
    s.add(ball(0.33, 12, 9), skin, [k * 0.28, 1.48, -0.82], [0.75, 1.25, 1.1]);
    limb(s, m([[0.32, 1.45, -0.75], [0.4, 1.18, -0.5], [0.36, 1.0, -0.85], [0.38, base + 0.12, -0.68]]), [0.22, 0.095], skin, claw, { paw: 0.15 });
    limb(s, m([[0.3, 1.8, 0.2], [0.36, 1.35, 0.36], [0.3, 0.98, 0.42], [0.3, base + 0.12, 0.5]]), [0.22, 0.09], skin, claw, { paw: 0.15 });
    for (let i = 0; i < 4; i++) crystal(s, high(1.5, 2.6, '#4fb4f0', '#ffffff'), 0.09 - i * 0.01, 0.55 - i * 0.07, [k * (0.32 + i * 0.03), 1.98 - i * 0.1, 0.28 - i * 0.14], [-0.35, 0, -k * (0.75 + i * 0.12)], 5);
  });
  // A ruff of frost, and blades of ice down the back.
  for (let i = 0; i < 13; i++) { const a = (i - 6) * 0.34; crystal(s, out(0, 2.35, 0.9, '#4fb4f0', '#d8f8ff', '#ffffff'), 0.085, 0.72 - Math.abs(i - 6) * 0.025, [Math.sin(a) * 0.26, 2.58, 0.42 + Math.cos(a) * 0.24], [Math.PI - 0.5, a, 0], 5); }
  for (let n = 0; n < 12; n++) { const k = 0.95 - n * 0.075; if (rider && k < 0.5 && k > 0.22) continue; const p = along(spine, k), q = along(spine, k + 0.02).sub(p).normalize(), r = girth(k), l = 0.42 + Math.sin(n / 11 * Math.PI) * 0.35; crystal(s, out(p.x, p.y, 0.8, '#3f8fe8', '#a5ecff', '#ffffff'), 0.075, l, [0, p.y + q.z * r * 0.75, p.z - q.y * r * 0.75], [Math.atan2(-q.y, q.z) - 0.35, 0, 0], 4); }
  all.add(s.mesh());

  const t = new Painted(), path = [[0, 0, 0.1], [0.2, -0.15, -0.5], [0.85, -0.3, -0.85], [1.5, -0.1, -0.6], [1.85, 0.4, -0.15], [1.75, 0.95, 0.1]];
  t.add(tube(path, taper(0.3, 0.06), { steps: 20, sides: 10 }), down(10, 20, ['#c5e9fb', '#eafaff', '#7cc4f2']), [0, 0, 0]);
  for (let n = 1; n < 10; n++) { const k = n * 0.09, p = along(path, k); crystal(t, out(p.x, p.y, 0.6, '#4fb4f0', '#ffffff'), 0.06, 0.42 - n * 0.015, [p.x, p.y + 0.18 - k * 0.15, p.z], [-0.4, 0, -0.35], 4); }
  for (let i = -3; i <= 3; i++) crystal(t, out(1.75, 0.95, 1, ...ice), 0.1, 0.95 - Math.abs(i) * 0.14, [1.74, 0.9, 0.1], [0.1, 0, 0.18 - i * 0.4], 5);
  const tail = place(t.mesh(), [0, 1.55, -1.1]); all.add(tail);

  const icy = (side, big, list, p, z) => {
    const w = mirrored(side, () => {
      const f = new Painted(), arm = [[0, 0, 0], [0.4, 0.42, 0], [0.8, 0.95, 0]];
      list.forEach(([a, l, k], i) => { const q = along(arm, k); crystal(f, out(q.x, q.y, l, '#3a7fe8', '#5cc4f7', '#b5f2ff', '#ffffff'), 0.17, l, [q.x, q.y, (i % 2) * 0.05], [0, 0, a], 4); if (i % 2) crystal(f, out(q.x, q.y, l * 0.5, '#8f7bf0', '#d4c6ff', '#ffffff'), 0.1, l * 0.52, [q.x, q.y, 0.12], [0, 0, a + 0.1], 4); });
      f.add(tube(arm, taper(0.12, 0.08), { steps: 6, sides: 8 }), '#e4f7ff', [0, 0, 0]);
      const g = f.mesh();
      // A thin sheet of northern lights hangs between the shards.
      const v = [], c = [], ix = [], hue = blend('#5cf0c8', '#6fc4ff', '#b08cff', '#ff9fe0');
      list.forEach(([a, l, k], i) => { const q = along(arm, k), h = hue(i / (list.length - 1)); v.push(q.x, q.y, 0, q.x - Math.sin(a) * l * 0.86, q.y + Math.cos(a) * l * 0.86, 0); c.push(h.r, h.g, h.b, 0.85, h.r, h.g, h.b, 0.28); if (i) { const b = i * 2; ix.push(b - 2, b - 1, b, b, b - 1, b + 1); } });
      const sheet = new T.BufferGeometry(); sheet.setAttribute('position', new T.BufferAttribute(new Float32Array(v), 3)); sheet.setAttribute('color', new T.BufferAttribute(new Float32Array(c), 4)); sheet.setIndex(ix);
      g.add(new T.Mesh(sheet, veil));
      return g;
    });
    place(w, p.map((q, i) => (i ? q : q * side)), [0, 0, 0], big); all.add(w); return w;
  };
  const flaps = [];
  for (const k of [-1, 1]) flaps.push(icy(k, 1.15, [[-2.1, 1.2, 0.35], [-1.85, 1.55, 0.6], [-1.58, 1.95, 0.85], [-1.28, 2.3, 1], [-0.98, 2.6, 1], [-0.68, 2.65, 1], [-0.38, 2.2, 1]], [0.24, 2.05, 0.0]), icy(k, 0.85, [[-2.65, 1.05, 0.4], [-2.35, 1.4, 0.65], [-2.05, 1.75, 0.9], [-1.78, 1.95, 1], [-1.5, 1.7, 1]], [0.24, 1.8, -0.5]));

  const h = new Painted(); skull(h, high(-0.3, 0.4, '#cdeefc', '#ffffff'), '#9fd8f7', '#5cb8f2', { snout: 1.02 });
  for (let i = 0; i < 9; i++) { const a = (i - 4) * 0.33; crystal(h, out(0, 0.2, 1.4, '#3a7fe8', '#7fdcff', '#ffffff'), 0.075, 1.15 - Math.abs(i - 4) * 0.13 - (i % 2) * 0.22, [Math.sin(a) * 0.24, 0.26, -0.1 - Math.abs(i - 4) * 0.03], [-0.42, 0, -a * 0.85], 5); }
  pairs((k) => { for (const [y, l, a] of [[0.05, 0.62, 1.3], [-0.08, 0.52, 1.7], [-0.18, 0.38, 2.1]]) crystal(h, out(0, 0, 0.9, '#4fb4f0', '#ffffff'), 0.06, l, [k * 0.28, y, -0.1], [-0.45, 0, -k * a], 4); });
  h.add(ring(0.33, 0.03, TAU, 22), '#dfe9ff', [0, 0.21, 0.03], [1.02, 1.05, 1], [HALF + 0.35, 0, 0]);
  const head = place(h.mesh(), [0, 3.95, 0.5], [0.12, 0, 0], 1.08), eye = stare('#8f6bf0', head); all.add(head);
  const jewel = new Painted().add(new T.SphereGeometry(0.075, 4, 2), '#b08cff', [0, 0, 0], [0.9, 1.5, 0.5]).glow(); head.add(place(jewel, [0, 0.36, 0.33], [-0.3, 0, 0]));
  const gem = heart('#8f7bf0', '#f0e8ff', 0.16); all.add(place(gem, [0, 2.32, 0.86], [-0.2, 0, 0]));
  all.add(place(halo(2.9, '#c5f2ff', 0.75), [0, 2.8, -1.1]));
  return { all, head, tail, eye, flaps, gem, mouth: [0, 3.8, 1.4], wide: 1.6, seat: [0.42, 2.0, 0.0], fold: 0.36, low: 0.6, height: 5.4 };
}

// ---------- 4. The living mountain: so old that a hill, a waterfall and a cherry tree grow on its back ----------
function mountain() {
  const all = new T.Group(), s = new Painted(), skin = high(0, 2.6, '#176058', '#27957a', '#74d68c'), stone = high(0, 3, '#4d4a86', '#7f7dc0', '#c9c6f2'), claw = '#efe4c8';
  s.add(ball(1, 22, 15), (x, y, z) => skin(x, y, z), [0, 1.3, -0.3], [1.12, 0.92, 1.6]);
  const neck = [[0, 1.4, 0.8], [0, 1.65, 1.3], [0, 2.05, 1.65], [0, 2.25, 1.95]];
  s.add(tube(neck, taper(0.66, 0.36), { steps: 10, sides: 14 }), skin, [0, 0, 0]);
  for (let n = 0; n < 5; n++) { const p = along(neck, 0.1 + n * 0.2), r = 0.62 - n * 0.06; s.add(ball(1, 12, 7), n % 2 ? '#efe4b4' : '#dccf94', [0, p.y - r * 0.55, p.z + r * 0.5], [r * 0.78, 0.17, r * 0.5], [0.15, 0, 0]); }
  pairs((k, m) => {
    for (const [z, x] of [[0.65, 0.88], [-1.2, 0.86]]) {
      s.add(ball(0.52, 14, 10), skin, [k * x * 0.92, 1.15, z], [0.85, 1.15, 1.05]);
      limb(s, m([[x, 1.0, z], [x + 0.1, 0.6, z + 0.06], [x + 0.06, 0.2, z + 0.04]]), [0.44, 0.33], skin, claw, { paw: 0.32, toes: 4 });
      for (const [y, dz, r] of [[1.42, 0.1, 0.34], [1.02, 0.28, 0.27], [0.66, 0.2, 0.22]]) s.add(boulder(r), stone, [k * (x + 0.28), y, z + dz], [0.62, 1, 1], [0.3, y * 3, 0.2]);
    }
    for (let i = 0; i < 4; i++) s.add(boulder(0.3 - i * 0.03), stone, [k * (0.62 - i * 0.05), 1.95 + i * 0.12, 0.85 + i * 0.27], [0.8, 0.7, 1], [i, k, 0]);
  });
  // The mountain itself.
  const rock = (r1, r2, h, p, turn) => { s.add(facets(cyl(r1, r2, h, 7)), high(1.7, 4.4, '#4d4a86', '#6f6cb8', '#a9a6e6', '#e6e6ff'), p, 1, [0, turn, 0]); };
  rock(0.62, 1.12, 1.35, [-0.1, 2.55, -0.95], 0.3); rock(0.28, 0.62, 0.95, [-0.1, 3.68, -0.95], 0.3); rock(0.02, 0.28, 0.75, [-0.1, 4.5, -0.95], 0.3); rock(0.06, 0.55, 1.6, [-0.85, 2.4, -1.35], 0.9); rock(0.06, 0.6, 1.5, [0.75, 2.45, -1.45], 0.1); rock(0.05, 0.4, 0.95, [-0.75, 2.1, -0.35], 0.5);
  s.add(cone(0.42, 1.0, 7), '#ffffff', [-0.1, 4.44, -0.95], 1, [0, 0.3, 0]).add(cone(0.26, 0.62, 7), '#ffffff', [-0.85, 3.0, -1.35], 1, [0, 0.9, 0]).add(cone(0.28, 0.62, 7), '#ffffff', [0.75, 3.0, -1.45], 1, [0, 0.1, 0]);
  for (const [x, y, z, r] of [[0.2, 2.1, 0.2, 0.62], [0.75, 1.9, -0.4, 0.5], [-0.6, 2, 0.3, 0.5], [0, 2, -1.6, 0.6], [0.75, 1.85, -1.1, 0.45], [-0.8, 1.9, -1.15, 0.5]]) s.add(ball(r, 12, 8), high(1.6, 2.6, '#3fa860', '#b4ec6a'), [x, y, z], [1.2, 0.62, 1.15]);
  // The cherry tree, bent by the wind.
  s.add(tube([[0.45, 2.2, 0.05], [0.62, 2.75, 0.1], [0.42, 3.25, 0.02], [0.68, 3.8, 0]], taper(0.19, 0.08), { steps: 10, sides: 8 }), high(2.2, 3.8, '#5b3b34', '#8a5a4a'), [0, 0, 0]);
  for (const path of [[[0.46, 3.2, 0.02], [0.05, 3.55, 0.12], [-0.2, 3.95, 0.2]], [[0.56, 3.0, 0.06], [1.0, 3.3, 0.2], [1.3, 3.55, 0.2]]]) s.add(tube(path, taper(0.09, 0.04), { steps: 6, sides: 6 }), '#7a4e42', [0, 0, 0]);
  for (const [x, y, z, r] of [[0.7, 4.15, 0, 0.66], [0.15, 4.2, 0.1, 0.5], [1.25, 3.95, 0.1, 0.55], [-0.3, 4.0, 0.2, 0.4], [1.6, 3.62, 0.2, 0.36], [0.5, 4.55, -0.1, 0.45], [0.95, 3.8, 0.42, 0.4], [1.05, 4.45, -0.1, 0.4], [0.35, 3.92, 0.42, 0.34]]) s.add(ball(r, 11, 8), high(3.4, 4.9, '#f06fa8', '#ffa9cc', '#ffe0ee'), [x, y, z], [1.15, 0.85, 1]);
  // Somebody lives up there.
  s.at([-0.62, 2.35, 0.32], 0.15, 1.1, () => { s.add(brick(0.42, 0.34, 0.36, 0.03), '#fff0d2', [0, 0.17, 0]).add(cone(0.42, 0.34, 4), '#d8503f', [0, 0.5, 0], 1, [0, HALF / 2, 0]).add(brick(0.12, 0.2, 0.03, 0.01), '#7a4e2a', [-0.08, 0.12, 0.185]); });
  for (const [x, y, z, c] of [[0.95, 2.18, -0.1, '#e8484f'], [0.8, 2.22, 0.25, '#ffb03b'], [-1.05, 2.12, 0.15, '#e8484f']]) s.add(cyl(0.035, 0.045, 0.2, 7), '#fff6e2', [x, y, z]).add(ball(0.12, 10, 6), c, [x, y + 0.12, z], [1, 0.65, 1]);
  for (let i = 0; i < 9; i++) { const k = i % 2 ? 1 : -1, z = 0.9 - i * 0.28; s.add(tube([[k * 1.0, 1.75, z], [k * 1.16, 1.45, z], [k * 1.13, 1.0 - (i % 3) * 0.12, z + 0.04]], taper(0.05, 0.015), { steps: 6, sides: 5 }), '#5fae48', [0, 0, 0]); }
  all.add(s.mesh());

  const g = new Painted();
  // The waterfall, and old runes that glow.
  const fall = [[-0.16, 3.75, -0.62], [-0.3, 3.2, -0.38], [-0.42, 2.6, -0.2], [-0.85, 2.3, -0.2], [-1.14, 1.75, -0.24], [-1.27, 1.1, -0.26], [-1.3, 0.15, -0.26]];
  g.add(tube(fall, (k) => 0.08 + k * 0.14, { steps: 24, sides: 7 }), (x, y, z, n, i) => blend('#e8fbff', '#6fd3f7', '#b5efff', '#ffffff')((i % 8) / 7 + Math.sin(y * 9) * 0.12), [0, 0, 0]);
  for (const [x, z, r] of [[-1.32, -0.26, 0.28], [-1.55, 0.0, 0.19], [-1.55, -0.5, 0.2], [-1.4, 0.18, 0.15]]) g.add(ball(r, 9, 7), '#ffffff', [x, 0.12, z], [1.2, 0.7, 1.1]);
  g.add(brick(0.09, 0.09, 0.02, 0.005), '#ffe04f', [-0.51, 2.58, 0.53], 1, [0, 0.15, 0]);
  pairs((k) => { for (const z of [0.72, -1.12]) for (const [y, r] of [[1.42, 0.17], [1.0, 0.13]]) { g.add(ring(r, 0.034, TAU * 0.78, 16), '#ffe45f', [k * (1.42 - (1.42 - y) * 0.05), y, z + 0.16], 1, [0, k * HALF, y * 2]).add(ball(0.035, 7, 5), '#efffc9', [k * 1.44, y, z + 0.16]); } });
  all.add(g.glow());

  const t = new Painted(), path = [[0, 0, 0.2], [0.05, -0.2, -0.5], [-0.45, -0.45, -1.05], [-1.25, -0.52, -1.1], [-1.75, -0.4, -0.55]];
  t.add(tube(path, taper(0.62, 0.14), { steps: 16, sides: 12 }), down(12, 16, ['#4db886', '#27957a', '#176058']), [0, 0, 0]);
  for (let n = 0; n < 7; n++) { const p = along(path, 0.12 + n * 0.12); t.add(boulder(0.3 - n * 0.025), high(-0.6, 0.8, '#4d4a86', '#c9c6f2'), [p.x, p.y + 0.5 - n * 0.055, p.z], [0.7, 1.15, 0.9], [n, n * 2, 0]); }
  for (const [x, y, z, r] of [[-1.78, -0.1, -0.5, 0.3], [-1.95, -0.28, -0.35, 0.22], [-1.6, -0.2, -0.32, 0.22]]) t.add(ball(r, 9, 7), high(-0.4, 0.2, '#f06fa8', '#ffe0ee'), [x, y, z], [1, 0.9, 1]);
  const tail = place(t.mesh(), [0, 1.15, -1.75]); all.add(tail);

  const h = new Painted(); skull(h, high(-0.3, 0.45, '#2fa083', '#86e097'), '#f3e8b8', '#ffd23d', { snout: 0.92 });
  pairs((k, m) => {
    const bark = high(0.2, 1.6, '#c98a1f', '#ffd23d', '#fff6c9');
    for (const [path, r] of [[[[0.18, 0.24, -0.08], [0.5, 0.6, -0.26], [0.82, 1.0, -0.22], [1.12, 1.36, -0.1]], 0.105], [[[0.48, 0.58, -0.25], [0.85, 0.7, -0.1], [1.2, 0.95, 0.05]], 0.06], [[[0.7, 1.0, -0.22], [0.58, 1.3, -0.2], [0.62, 1.62, -0.1]], 0.055]]) h.add(tube(m(path), taper(r, 0.02), { steps: 9, sides: 7 }), bark, [0, 0, 0]);
    for (const [x, y, z, a] of [[1.14, 1.38, -0.1, 0.5], [1.22, 0.97, 0.05, 1], [0.62, 1.64, -0.1, 0], [0.92, 1.12, -0.16, 1.3], [0.9, 0.74, -0.05, 0.4]]) h.add(feather(0.36, 0.15), high(0.7, 1.9, '#3fb870', '#b8f58a'), [k * x, y, z], 1, [0, 0, -k * a]);
    h.add(ball(0.2, 9, 6), '#5fd08a', [k * 0.46, 0.06, -0.06], [1.4, 0.4, 0.8], [0, 0, -k * 0.35]);
    h.add(tube(m([[0.13, 0.0, 0.74], [0.36, -0.22, 0.76], [0.42, -0.62, 0.66]]), taper(0.055, 0.012), { steps: 7, sides: 6 }), '#e9f2c9', [0, 0, 0]);
  });
  for (let i = -3; i <= 3; i++) h.add(tube([[i * 0.07, -0.24, 0.5 - Math.abs(i) * 0.06], [i * 0.1, -0.5, 0.52 - Math.abs(i) * 0.07], [i * 0.07, -0.95 + Math.abs(i) * 0.12, 0.44 - Math.abs(i) * 0.06]], taper(0.07, 0.015), { steps: 7, sides: 6 }), high(-0.95, -0.2, '#f6fbe0', '#b9d890'), [0, 0, 0]);
  const head = place(h.mesh(), [0, 2.35, 2.05], [0.12, 0, 0], 1.32), eye = stare('#ffb52e', head, 0.76); all.add(head);
  const gem = heart('#ff5fa2', '#ffe0ee', 0.15); head.add(place(gem, [0, 0.35, 0.31], [-0.5, 0, 0], 0.75));
  return { all, head, tail, eye, flaps: [], gem, mouth: [0, 2.05, 3.1], wide: 1.7, seat: [0, 2.0, 1.12], fold: 0, height: 5 };
}

// ---------- 5. The storm of three: one black dragon, three heads, and a different power in each ----------
function storm(rider) {
  const all = new T.Group(), s = new Painted(), dark = ['#17121f', '#2b2140', '#3f2d63'], skin = high(0, 3, ...dark), claw = '#ffd9a0', hot = ['#ff3d1f', '#ff8a1f', '#ffe04f'];
  s.add(tube([[0, 1.0, -1.0], [0, 1.25, -0.5], [0, 1.45, 0.05], [0, 1.6, 0.4]], (k) => 0.55 + Math.sin(k * Math.PI * 0.8) * 0.2, { steps: 12, sides: 16 }), skin, [0, 0, 0]).add(ball(0.55, 14, 10), skin, [0, 1.0, -0.98]).add(ball(0.7, 16, 12), skin, [0, 1.62, 0.38], [1.15, 0.95, 0.85]);
  pairs((k, m) => {
    s.add(ball(0.5, 13, 10), skin, [k * 0.55, 0.88, -0.85], [0.8, 1.15, 1.2]);
    limb(s, m([[0.62, 0.85, -0.8], [0.8, 0.6, -0.38], [0.72, 0.4, -0.75], [0.78, 0.17, -0.5]]), [0.34, 0.17], skin, claw, { paw: 0.24 });
    limb(s, m([[0.62, 1.5, 0.3], [0.86, 1.0, 0.4], [0.72, 0.55, 0.55], [0.74, 0.17, 0.7]]), [0.34, 0.17], skin, claw, { paw: 0.24 });
    for (const [x, y, z, l, a] of [[0.72, 1.95, 0.25, 0.75, 0.7], [0.82, 1.65, 0.3, 0.55, 1.1], [0.9, 1.05, 0.32, 0.38, 1.3], [0.62, 1.3, -0.75, 0.5, 0.9]]) s.add(cone(0.12, l, 5), out(k * x, y, 0.6, '#3f2d63', '#8a5ae0'), [k * x, y, z], 1, [-0.4, 0, -k * a]);
  });
  if (!rider) for (let n = 0; n < 7; n++) s.add(cone(0.14, 0.62 - Math.abs(n - 2) * 0.05, 4), high(1.4, 2.6, '#3f2d63', '#a06bff'), [0, 2.12 - n * 0.09, 0.0 - n * 0.2], [0.45, 1, 1], [-0.7, 0, 0]);
  // Three necks, spreading like a crown.
  const powers = [
    { path: [[-0.38, 1.85, 0.42], [-0.95, 2.35, 0.62], [-1.12, 2.85, 0.5], [-1.22, 3.1, 0.75]], at: [-1.24, 3.18, 0.85], turn: [0.12, -0.42, 0.1], size: 0.94, glow: '#ff6a1f', bright: '#ffe04f', colors: ['#c81f2e', '#ff6a1f', '#ffe04f'] },
    { path: [[0, 2.0, 0.42], [0, 2.75, 0.62], [0, 3.35, 0.3], [0, 3.85, 0.5]], at: [0, 3.92, 0.6], turn: [0.14, 0, 0], size: 1.16, glow: '#b06bff', bright: '#f4dcff', colors: ['#5a2fd0', '#b06bff', '#ffd9ff'] },
    { path: [[0.38, 1.85, 0.42], [0.95, 2.3, 0.7], [1.15, 2.65, 0.62], [1.3, 2.85, 0.9]], at: [1.32, 2.92, 1.0], turn: [0.1, 0.2, -0.1], size: 0.94, glow: '#2fd0ff', bright: '#e0ffff', colors: ['#1f8fe8', '#2fd0ff', '#e0ffff'] },
  ];
  const lines = new Painted();
  for (const p of powers) {
    const r = taper(0.4 * p.size, 0.21 * p.size), b = blend('#2b2140', '#2b2140', p.colors[0]);
    s.add(tube(p.path, r, { steps: 16, sides: 12 }), (x, y, z, n, i) => b(Math.floor(i / 13) / 16), [0, 0, 0]);
    for (let n = 0; n < 9; n++) { const k = 0.08 + n * 0.105, q = along(p.path, k), w = along(p.path, k + 0.02).sub(q).normalize(); s.add(feather(0.4 + n * 0.02, 0.2), out(q.x, q.y, 0.55, ...p.colors), [q.x, q.y + w.z * r(k) * 0.8, q.z - r(k) * 0.8], 1, [-0.95, 0, -q.x * 0.25]);
      const f = r(k); lines.add(ball(1, 10, 6), blend(...p.colors)(0.25 + n * 0.08).getStyle(), [q.x, q.y - w.z * f * 0.84, q.z + w.y * f * 0.84], [f * 0.62, 0.055, f * 0.28], [-0.2, 0, 0]); }
  }
  all.add(s.mesh());

  // Light shows through the cracks in its hide.
  const crack = (points) => lines.add(tube(points, (k) => 0.012 + Math.sin(k * Math.PI) * 0.032, { steps: 8, sides: 5 }), high(0.3, 2.1, ...hot), [0, 0, 0]);
  pairs((k, m) => {
    crack(m([[0.28, 1.15, 1.0], [0.42, 1.42, 0.98], [0.36, 1.62, 0.99], [0.62, 1.9, 0.78]])); crack(m([[0.42, 1.42, 0.98], [0.68, 1.36, 0.78], [0.8, 1.56, 0.62]]));
    crack(m([[0.98, 0.95, 0.52], [1.0, 0.75, 0.62], [0.86, 0.55, 0.74], [0.88, 0.32, 0.8]])); crack(m([[0.88, 1.2, -0.7], [0.99, 0.95, -0.55], [0.94, 0.75, -0.35]]));
  });
  lines.add(ring(0.3, 0.035, TAU, 24), '#ffe04f', [0, 1.5, 0.98], 1, [-0.15, 0, 0]);
  all.add(lines.glow());

  const t = new Painted(), path = [[0, 0, 0.2], [-0.1, -0.2, -0.5], [-0.7, -0.45, -0.95], [-1.5, -0.4, -0.8], [-1.95, 0.05, -0.35], [-1.85, 0.65, -0.1]];
  t.add(tube(path, taper(0.48, 0.07), { steps: 18, sides: 11 }), down(11, 18, ['#2b2140', '#2b2140', '#5a2fd0']), [0, 0, 0]);
  for (let n = 0; n < 9; n++) { const k = 0.08 + n * 0.1, p = along(path, k); t.add(cone(0.1, 0.46 - n * 0.02, 4), high(-0.4, 1, '#5a2fd0', '#c99bff'), [p.x, p.y + 0.52 - k * 0.42, p.z], [0.5, 1, 1], [-0.3, k * 2, 0]); }
  const bolt = (s2, long, wide, color, p, a) => s2.at(p, 0, 1, () => s2.add(slab([[wide, 0], [wide * 0.45, -long * 0.46], [-wide * 0.55, -long * 0.5], [0, 0]], 0.07), color, [0, 0, 0], 1, [0, 0, a]).add(slab([[wide * 1.15, long * 0.06], [-wide * 0.25, -long * 0.62], [0, 0]], 0.07), color, [Math.sin(a) * long * 0.4, -Math.cos(a) * long * 0.4, 0.01], 1, [0, 0, a]));
  const sting = new Painted(); bolt(sting, 1.15, 0.36, '#ffe04f', [-1.95, 1.75, -0.05], 0.1);
  const tail = t.mesh(); tail.add(sting.glow()); place(tail, [0, 1.0, -1.35]); all.add(tail);

  const flaps = [-1, 1].map((side) => {
    const w = mirrored(side, () => {
      const f = new Painted(), wrist = [1.0, 1.75], tips = [[2.1, 2.75], [2.95, 1.85], [3.15, 0.8], [2.6, -0.1], [1.75, -0.6]], edge = [[0.55, 1.1], [0, 0], [0.35, -0.65]], flat = (q) => q.map(([x, y]) => [x, y, 0]);
      let last = edge[2];
      for (const tip of [...tips].reverse()) { for (const [k, d] of [[0.25, 0.2], [0.5, 0.29], [0.75, 0.2]]) edge.push([last[0] + (tip[0] - last[0]) * k + (wrist[0] - tip[0]) * d, last[1] + (tip[1] - last[1]) * k + (wrist[1] - tip[1]) * d]); edge.push(last = tip); }
      edge.push(wrist);
      const web = blend('#1d1430', '#4a1f8f', '#c02f9f', '#ff6a4f', '#ffc24f');
      f.add(slab(edge.map(([x, y]) => [x - wrist[0], y - wrist[1]]), 0.04), (x, y) => web(Math.hypot(x - wrist[0], y - wrist[1]) / 2.45), [...wrist, 0]);
      f.add(tube(flat([[0, 0], [0.42, 0.95], wrist]), taper(0.19, 0.11), { steps: 8, sides: 9 }), '#241a38', [0, 0, 0]);
      for (const [x, y] of tips) f.add(tube(flat([wrist, [(wrist[0] + x) / 2 + 0.06, (wrist[1] + y) / 2 + 0.16], [x, y]]), taper(0.08, 0.018), { steps: 8, sides: 7 }), out(...wrist, 2.4, '#241a38', '#4a2f7f'), [0, 0, 0]).add(cone(0.06, 0.26, 6), '#ffd9a0', [x, y, 0], 1, [0, 0, Math.atan2(y - wrist[1], x - wrist[0]) - HALF]);
      for (const [a, l] of [[0.35, 0.62], [-0.35, 0.42]]) f.add(cone(0.085, l, 6), '#ffd9a0', [wrist[0] - Math.sin(a) * 0.3, wrist[1] + 0.28, 0], 1, [0, 0, a]);
      const g = f.mesh(), veins = new Painted();
      for (const [x, y] of tips) for (const z of [-0.045, 0.045]) { const at = (k, o) => [wrist[0] + (x - wrist[0]) * k + o, wrist[1] + (y - wrist[1]) * k + 0.12 - o * 0.6, z]; veins.add(tube([at(0.4, 0), at(0.52, 0.1), at(0.62, -0.06), at(0.76, 0.05)], (k) => 0.008 + Math.sin(k * Math.PI) * 0.018, { steps: 7, sides: 4 }), '#ffd23d', [0, -0.18, 0]); }
      g.add(veins.glow());
      return g;
    });
    place(w, [side * 0.42, 1.9, -0.15], [0, 0, 0], 0.98); all.add(w); return w;
  });

  let head, eye;
  for (const [i, p] of powers.entries()) {
    const h = new Painted(), g = new T.Group(); skull(h, high(-0.3, 0.45, '#2b2140', '#3f2d63'), '#1d1629', p.glow, { fangs: '#fff0d2' });
    pairs((k, m) => {
      const c = down(8, 12, ['#2b2140', p.colors[0], p.colors[1], p.colors[2]]);
      if (i === 0) h.add(tube(m([[0.18, 0.22, -0.08], [0.5, 0.36, -0.22], [0.72, 0.72, -0.16], [0.58, 1.08, 0.06]]), taper(0.11, 0.012), { steps: 12, sides: 8 }), c, [0, 0, 0]);
      if (i === 1) { h.add(tube(m([[0.17, 0.24, -0.08], [0.36, 0.62, -0.3], [0.46, 1.05, -0.3], [0.36, 1.55, -0.1]]), taper(0.11, 0.012), { steps: 12, sides: 8 }), c, [0, 0, 0]).add(tube(m([[0.26, 0.12, -0.12], [0.6, 0.3, -0.36], [0.86, 0.68, -0.36]]), taper(0.08, 0.01), { steps: 12, sides: 8 }), c, [0, 0, 0]); }
      if (i === 2) for (const [x, l, a] of [[0.14, 0.85, 0.2], [0.24, 0.65, 0.62], [0.3, 0.45, 1.05]]) crystal(h, out(0, 0.2, 1, ...p.colors), 0.085, l, [k * x, 0.2, -0.08], [-0.4, 0, -k * a], 5);
      for (const [y, l, a] of [[0.06, 0.5, 1.15], [-0.08, 0.42, 1.55], [-0.2, 0.32, 2]]) h.add(cone(0.085, l, 4), out(0, 0, 0.8, '#2b2140', ...p.colors), [k * (0.3 + l * 0.34), y + Math.cos(a) * l * 0.35, -0.14], [0.8, 1, 0.45], [-0.4, 0, -k * a]);
    });
    g.add(h.mesh(), place(heart(p.glow, p.bright, 0.09), [0, 0.35, 0.3], [-0.5, 0, 0]));
    const e = stare(p.glow, g, i === 1 ? 0.84 : 0.94); place(g, p.at, p.turn, p.size); all.add(g);
    if (i === 1) { head = g; eye = e; }
    p.head = g; p.eye = e;
  }
  const flash = new Painted();
  for (const [x, y, z, l, a] of [[-2.2, 4.75, -0.5, 1.15, 0.35], [2.25, 4.7, -0.5, 1.2, -0.35], [-0.95, 5.1, -0.6, 0.85, 0.15], [0.98, 5.0, -0.6, 0.9, -0.2]]) bolt(flash, l * 1.25, 0.3, high(3.3, 5.2, '#ffa21f', '#ffe04f', '#fffbe0'), [x, y + 0.2, z], a);
  const bolts = flash.glow(); all.add(bolts);
  const gem = heart('#ff8a1f', '#fff3b8', 0.19); all.add(place(gem, [0, 1.5, 1.0], [-0.15, 0, 0]));
  all.add(place(halo(3, '#b06bff', 0.7), [0, 3, -0.9]));
  return { all, head, tail, eye, flaps, gem, mouth: [0, 3.85, 1.6], wide: 1.6, seat: [0.56, 2.3, 0.12], fold: 0.4, height: 5.2, tick: (t) => {
    bolts.visible = (t * 0.9) % 1 < 0.72;
    powers.forEach((p, i) => { if (i === 1) return; p.head.rotation.y = p.turn[1] + Math.sin(t * 0.8 + i) * 0.14; p.eye.scale.y = (t + i) % 5 < 0.12 ? 0.1 : 1; });
  } };
}

// ---------- 6. The bookwyrm: wings of pages, a reader's spectacles, and always one more chapter ----------
const box = (w, h, d) => new T.BoxGeometry(w, h, d);
// A closed book lying flat, and an open one facing +z.
const tome = (s, w, h, d, color, p, turn) => s.at(p, turn, 1, () => s.add(brick(w, h, d, 0.05), color).add(box(w * 0.97, h * 0.7, d * 0.97), '#fff3d6', [0.05, 0, 0.05]).add(box(w * 1.005, h * 0.16, d * 0.12), GOLD, [0, 0, d * 0.32]).add(box(w * 1.005, h * 0.16, d * 0.12), GOLD, [0, 0, -d * 0.32]));
const openBook = (s, size, cover) => {
  const wide = 0.62 * size, tall = 0.8 * size;
  for (const k of [-1, 1]) {
    s.add(box(wide * 1.08, tall * 1.08, 0.05 * size), cover, [k * wide * 0.5, 0, -0.04 * size], 1, [0, -k * 0.38, 0]).add(box(wide, tall, 0.09 * size), '#fff8e6', [k * wide * 0.48, 0, 0.03 * size], 1, [0, -k * 0.38, 0]);
    for (let i = 0; i < 4; i++) s.add(box(wide * (i === 3 ? 0.42 : 0.68), 0.035 * size, 0.02), '#8a6a5a', [k * wide * 0.48, tall * (0.28 - i * 0.17), 0.085 * size], 1, [0, -k * 0.38, 0]);
  }
};
function books(rider) {
  const all = new T.Group(), s = new Painted(), low = 0.78, skin = high(low, 4, '#7a2848', '#a8405f', '#d06a80'), claw = '#fff0d2', navy = '#3f63b8';
  if (!rider) { // it reads sitting on whatever it finished last
    tome(s, 2.5, 0.3, 1.9, '#2f8f86', [0, 0.15, -0.3], 0.14); tome(s, 2.2, 0.26, 1.7, '#e0a02f', [0.05, 0.43, -0.32], -0.12); tome(s, 2.0, 0.24, 1.6, '#6b4fb8', [-0.03, 0.68, -0.3], 0.06);
    tome(s, 0.95, 0.2, 0.7, '#c8443f', [1.55, 0.1, 0.75], 0.7); tome(s, 0.8, 0.17, 0.6, navy, [1.5, 0.28, 0.75], 0.35);
  }
  const spine = [[0, 1.2, -0.72], [0, 1.4, -0.45], [0, 1.85, -0.12], [0, 2.3, 0.0], [0, 2.8, -0.06], [0, 3.2, 0.0], [0, 3.42, 0.18]];
  const girth = (k) => (k < 0.42 ? 0.47 + Math.sin(k / 0.42 * Math.PI * 0.7) * 0.12 : 0.56 - 0.35 * Math.min(1, (k - 0.42) / 0.33) ** 0.8);
  s.add(tube(spine, girth, { steps: 22, sides: 14 }), skin, [0, 0, 0]).add(ball(0.49, 14, 10), skin, [0, 1.2, -0.7]);
  // Its belly is a stack of pages.
  for (let n = 0; n < 9; n++) { const k = 0.14 + n * 0.068, p = along(spine, k), q = along(spine, k + 0.02).sub(p).normalize(), r = girth(k); s.add(ball(1, 12, 7), n % 2 ? '#fff8e6' : '#f0dcb0', [0, p.y - q.z * r * 0.76, p.z + q.y * r * 0.76], [r * 0.72, 0.13, r * 0.4], [-0.22, 0, 0]); }
  pairs((k, m) => {
    s.add(ball(0.42, 13, 10), skin, [k * 0.42, low + 0.36, -0.42], [0.8, 0.95, 1.2]);
    limb(s, m([[0.46, low + 0.38, -0.3], [0.62, low + 0.34, 0.2], [0.58, low + 0.14, 0.52]]), [0.3, 0.17], skin, claw, { paw: 0.2 });
    s.add(tube(m([[0.38, 2.12, 0.04], [0.78, 1.8, 0.26], [0.72, 1.68, 0.72], [0.5, 1.78, 0.98]]), taper(0.19, 0.1), { steps: 9, sides: 9 }), skin, [0, 0, 0]).add(ball(0.14, 9, 7), skin, [k * 0.5, 1.78, 1.02], [0.9, 1, 1]);
    for (let i = 0; i < 3; i++) s.add(cone(0.035, 0.16, 6), claw, [k * 0.42, 1.7 + i * 0.09, 1.14], 1, [HALF, 0, k * 0.9]);
    // A bow tie, of course.
    s.add(cone(0.21, 0.42, 5), '#2fb5a8', [k * 0.23, 2.66, 0.36], [1, 1, 0.5], [0, 0, k * HALF]);
  });
  s.add(ball(0.1, 9, 7), GOLD, [0, 2.66, 0.4]).add(ring(0.3, 0.06, TAU, 18), '#2fb5a8', [0, 2.72, -0.02], 1, [HALF + 0.15, 0, 0]);
  // Books stand along its back, where other dragons have spikes.
  for (let n = 0; n < 7; n++) { const k = 0.9 - n * 0.115; if (rider && k < 0.6 && k > 0.25) continue; const p = along(spine, k), q = along(spine, k + 0.02).sub(p).normalize(), r = girth(k), tall = 0.34 + Math.sin(n / 6 * Math.PI) * 0.2, at = [0, p.y + q.z * (r + tall * 0.3), p.z - q.y * (r + tall * 0.3)], tilt = [-1.1 + n * 0.08, 0, 0]; s.add(box(0.13, tall, 0.36), ['#2fb5a8', '#e0a02f', '#6b4fb8', '#e8604f'][n % 4], at, 1, tilt).add(box(0.075, tall * 1.02, 0.3), '#fff3d6', [at[0], at[1] + 0.02, at[2] - 0.03], 1, tilt); }
  // The book it cannot put down.
  const reading = new Painted(); openBook(reading, 1.05, '#2f8f86'); const book = reading.mesh();
  all.add(s.mesh(), place(book, [0, 1.92, 1.12], [2.55, 0, 0]));

  const t = new Painted(), path = [[0, 0, 0.1], [0.2, -0.15, -0.5], [0.95, -0.28, -0.85], [1.65, -0.1, -0.5], [1.9, 0.45, -0.1], [1.72, 1.0, 0.1]], end = along(path, 1);
  t.add(tube(path, taper(0.36, 0.09), { steps: 18, sides: 10 }), down(10, 18, ['#a8405f', '#8a3050', '#5a2038']), [0, 0, 0]);
  // It ends in the nib of a golden pen.
  t.add(cyl(0.14, 0.12, 0.2, 12), '#2b2a4a', [end.x, end.y + 0.04, end.z], 1, [0, 0, 0.3]).add(slab([[0.24, 0.3], [0.17, 0.62], [0, 1.0], [-0.17, 0.62], [-0.24, 0.3], [0, 0]], 0.09), high(end.y, end.y + 1, '#ffb52e', '#ffe27a'), [end.x - 0.03, end.y + 0.1, end.z], 1, [0, 0, 0.3]).add(ball(0.055, 8, 6), '#2b2a4a', [end.x - 0.16, end.y + 0.52, end.z + 0.04]).add(box(0.025, 0.4, 0.11), '#2b2a4a', [end.x - 0.23, end.y + 0.76, end.z], 1, [0, 0, 0.3]).add(ball(0.09, 9, 7), '#3a3f9f', [end.x - 0.36, end.y + 1.16, end.z], [0.8, 1.25, 0.8], [0, 0, 0.3]);
  const tail = place(t.mesh(), [0, 1.22, -0.95]); all.add(tail);

  // Each wing is a book falling open: covers behind, page over page in front, on both sides.
  const flaps = [-1, 1].map((side) => {
    const w = mirrored(side, () => {
      const f = new Painted(), leaf = (l, h) => slab([[0.3, -h * 0.34], [l * 0.55, -h * 0.56], [l, -h * 0.5], [l * 1.04, 0], [l, h * 0.5], [l * 0.55, h * 0.44], [0.3, h * 0.34], [0, 0]], 0.03), spot = (x, y, a) => [Math.cos(a) * x - Math.sin(a) * y, Math.sin(a) * x + Math.cos(a) * y];
      for (const a of [1.22, -0.5]) { f.add(slab([[0.3, -0.5], [2.55, -0.66], [2.55, 0.66], [0.3, 0.5], [0, 0]], 0.07), out(0, 0, 2.6, '#2a4488', '#4f78d8'), [0, 0, 0], 1, [0, 0, a]); for (const y of [-0.55, 0.55]) f.add(ball(0.16, 9, 7), GOLD, [...spot(2.45, y, a), 0], [1, 1, 0.55]); }
      for (let i = 0; i < 8; i++) for (const d of [-1, 1]) {
        const a = 1.12 - i * 0.215, l = 2.42 - i * 0.045, z = d * (0.05 + i * 0.026);
        f.add(leaf(l, 1.12), out(0, 0, 2.4, '#d9b98a', '#fff0cc', '#fffbef'), [0, 0, z], 1, [0, 0, a]);
        for (let n = 0; n < 3; n++) { const long = n === 1 ? 1.15 : 0.9, y = 0.4 - n * 0.13; f.add(slab([[long, 0], [long, 0.045], [0, 0.045], [0, 0]], 0.012), '#9a7564', [...spot(2.2 - long, y, a), z + d * 0.02], 1, [0, 0, a]); }
        if (i % 3 === 0) f.add(slab([[0.2, 0], [0.2, 0.2], [0, 0.2], [0, 0]], 0.02), ['#e8604f', '#2fb5a8', '#8a6bd8'][i / 3], [...spot(0.92, 0.26, a), z + d * 0.02], 1, [0, 0, a]);
      }
      f.add(tube([[0, 0, 0], [0.35, 0.65, 0], [0.62, 1.35, 0]], taper(0.17, 0.09), { steps: 7, sides: 8 }), '#8a3050', [0, 0, 0]);
      return f.mesh();
    });
    place(w, [side * 0.3, 2.25, -0.28], [0, 0, 0], 1.12); all.add(w); return w;
  });

  const h = new Painted(); skull(h, high(-0.3, 0.45, '#a8405f', '#d06a80'), '#fff3d6', '#6a2040', { snout: 0.94, gentle: true });
  pairs((k, m) => {
    // Horns rolled up like scrolls, with a quill tucked behind each ear.
    h.add(cyl(0.12, 0.12, 0.62, 14), '#f5e0b0', [k * 0.42, 0.3, -0.12], 1, [HALF - 0.25, 0, 0]).add(ring(0.075, 0.018, TAU, 14), '#a87f4a', [k * 0.42, 0.225, 0.19], 1, [-0.25, 0, 0]).add(ring(0.03, 0.015, TAU, 10), '#a87f4a', [k * 0.42, 0.225, 0.192], 1, [-0.25, 0, 0]).add(ring(0.125, 0.026, TAU, 16), '#e8604f', [k * 0.42, 0.3, -0.12], 1, [-0.25, 0, 0]);
    h.add(feather(1.15, 0.3), out(0, 0, 1.6, '#3f63b8', '#ffffff', '#ffffff'), [k * 0.36, 0.06, -0.2], 1, [-0.45, 0, -k * 0.85]).add(feather(0.62, 0.2), out(0, 0, 1, '#3f63b8', '#dfe8ff'), [k * 0.32, -0.04, -0.16], 1, [-0.35, 0, -k * 1.5]);
    h.add(ring(0.185, 0.026, TAU, 24), GOLD, [k * 0.195, 0.13, 0.475], 1, [0, k * 0.12, 0]).add(tube(m([[0.375, 0.14, 0.45], [0.41, 0.15, 0.2], [0.4, 0.1, 0.0]]), taper(0.02, 0.02), { steps: 5, sides: 6 }), GOLD, [0, 0, 0]);
  });
  h.add(cyl(0.02, 0.02, 0.06, 6), GOLD, [0, 0.15, 0.49], 1, [0, 0, HALF]);
  // Top marks, naturally.
  h.add(cyl(0.27, 0.31, 0.2, 16), '#2b2a4a', [0, 0.42, -0.08], 1, [-0.12, 0, 0]).add(box(0.82, 0.06, 0.82), '#38376a', [0, 0.54, -0.09], 1, [-0.12, HALF / 2, 0, 'XYZ']).add(ball(0.05, 8, 6), GOLD, [0, 0.59, -0.09]).add(tube([[0, 0.58, -0.09], [0.3, 0.57, 0.08], [0.45, 0.5, 0.17], [0.47, 0.26, 0.2]], taper(0.02, 0.02), { steps: 9, sides: 6 }), GOLD, [0, 0, 0]).add(cone(0.06, 0.2, 8), GOLD, [0.47, 0.18, 0.2]);
  const head = place(h.mesh(), [0, 3.5, 0.24], [0.2, 0, 0], 1.18), eye = stare('#2fa89a', head, 0.86); all.add(head);

  // The story rises out of the book as a ribbon of light, with what happens in it.
  const tale = new Painted(), swirl = Array.from({ length: 15 }, (_, i) => { const k = i / 14, a = 1.35 + k * TAU * 0.8, r = 0.35 + Math.sin(Math.min(1, k * 1.5) * HALF) * 1.75; return [Math.cos(a) * r, 2.15 + k * 3.1, Math.sin(a) * r * (k < 0.15 ? 1.6 : 1.05) + (1 - Math.min(1, k * 5)) * 0.75]; });
  tale.add(tube(swirl, (k) => 0.018 + Math.sin(k * Math.PI) * 0.055, { steps: 60, sides: 6 }), down(6, 60, ['#fff6c9', '#ffd23d', '#ffb52e', '#ff9fd0', '#b9a0ff']), [0, 0, 0]);
  for (const [k, r, c] of [[0.22, 0.13, '#fff6c9'], [0.36, 0.17, '#ffe04f'], [0.52, 0.12, '#ffffff'], [0.66, 0.18, '#ffe04f'], [0.8, 0.14, '#ffc9ec'], [1, 0.3, '#fff0a8']]) { const p = along(swirl, k); tale.add(spark(r), c, [p.x, p.y + 0.16, p.z + 0.05], 1, [0, 0, k * 5]); }
  all.add(tale.glow(), place(halo(0.95, '#ffe48a', 0.85), [0, 2.35, 0.98], [-0.5, 0, 0]), place(halo(3.3, '#ffdf9a', 0.7), [0, 3, -0.95]));
  const gem = heart('#ffc935', '#fff6c9', 0.1); all.add(place(gem, [0, 2.4, 0.56], [-0.2, 0, 0]));
  // Books that would rather fly than wait on a shelf.
  const flock = new T.Group();
  ['#e8604f', '#6b4fb8', '#2fb5a8', '#e0a02f', '#3f63b8'].forEach((c, i) => { const b = new Painted(), a = i * TAU / 5 + 0.3; openBook(b, 0.55, c); flock.add(place(b.mesh(), [Math.cos(a) * 2.5, 4.3, Math.sin(a) * 2.1], [-0.9, -a + HALF, 0.15])); });
  all.add(flock);
  return { all, head, tail, eye, flaps, gem, mouth: [0, 3.3, 1.35], wide: 1.5, tumble: 1, spray: 1.15, reach: 3.2, seat: [-0.62, 2.2, 0.02], fold: 0.38, low: low, height: 5, tick: (t) => { flock.rotation.y = t * 0.35; flock.children.forEach((b, i) => { b.position.y = 4.35 + (i % 2) * 0.5 + Math.sin(t * 1.8 + i * 2) * 0.14; }); } };
}

const SCULPTS = [sun, moon, winter, mountain, storm, books];
export function legend(n, { rider = null } = {}) {
  const root = new T.Group(), made = SCULPTS[n](!!rider);
  root.add(made.all);
  if (rider) {
    const who = squirrel(rider);
    who.scale.setScalar(0.62);
    who.position.set(...made.seat);
    made.all.add(who);
    for (const o of made.all.children) o.position.y -= made.low ?? 0; // with no peak to stand on
    made.mouth[1] -= made.low ?? 0;
  }
  root.userData = { ...made, epic: true, legend: true, kind: 'dragon' };
  return root;
}

// ---------- while they are little: the same babies as all the others, with a hint of what is coming ----------
const HINTS = [
  (h) => { // a crest of flames, and a sun that is still small
    const s = new Painted(), disc = new Painted().add(ring(0.62, 0.045, TAU, 30), '#ffd23d', [0, 0, 0]);
    for (let i = 0; i < 7; i++) { const a = (i - 3) * 0.4; s.add(feather(0.62 - Math.abs(i - 3) * 0.07, 0.22), out(0, 0.3, 0.8, '#ff6a1f', '#ffb52e', '#fff3b8'), [Math.sin(a) * 0.24, 0.36, -0.12], 1, [-0.4, 0, -a]); }
    for (let i = 0; i < 12; i++) { const a = i * TAU / 12, l = i % 2 ? 0.16 : 0.27; disc.add(cone(0.07, l, 4), '#ffb52e', [Math.cos(a) * (0.7 + l / 2), Math.sin(a) * (0.7 + l / 2), 0], [1, 1, 0.35], [0, 0, a - HALF]); }
    h.add(s.mesh(), place(disc.glow(), [0, 0.22, -0.36]));
  },
  (h, all) => { // silver antlers, a moon on the forehead and the first stars
    const s = new Painted(), st = new Painted();
    pairs((k, m) => {
      s.add(tube(m([[0.16, 0.4, -0.08], [0.26, 0.68, -0.16], [0.4, 0.92, -0.12]]), taper(0.055, 0.018), { steps: 7, sides: 7 }), '#e6ecff', [0, 0, 0]).add(tube(m([[0.26, 0.66, -0.15], [0.44, 0.7, -0.08]]), taper(0.04, 0.015), { steps: 4, sides: 6 }), '#e6ecff', [0, 0, 0])
        .add(tube(m([[0.2, -0.1, 0.56], [0.44, -0.2, 0.62], [0.62, -0.06, 0.5], [0.8, -0.16, 0.42]]), taper(0.026, 0.01), { steps: 9, sides: 6 }), '#8ff0ff', [0, 0, 0]);
      for (let i = 0; i < 3; i++) s.add(feather(0.44 - i * 0.05, 0.17), out(0, 0, 0.9, '#3fb0ff', '#e8ffff'), [k * 0.4, 0.2 - i * 0.12, -0.12], 1, [-0.4, 0, -k * (0.9 + i * 0.4)]);
    });
    for (const [x, y, z, r, turn] of [[0.45, 0.82, 0.26, 0.07, 0.9], [-0.47, 0.7, 0.24, 0.09, -0.95], [0.5, 0.5, 0.18, 0.06, 1.1], [-0.42, 0.95, 0.14, 0.06, -1.05]]) st.add(spark(r), '#fff3b8', [x * 1.06, y, z], 1, [0, turn, 0.3]);
    all.add(st.glow());
    h.add(s.mesh(), place(new Painted().add(crescent(0.5), '#fff0b0').glow(), [0, 0.36, 0.36], [-0.7, 0, 1.57], 0.085));
  },
  (h, all) => { // a small crown of ice
    const s = new Painted(), b = new Painted();
    for (let i = 0; i < 7; i++) { const a = (i - 3) * 0.36; crystal(s, out(0, 0.2, 0.9, '#3a8fe8', '#9fe8ff', '#ffffff'), 0.07, 0.56 - Math.abs(i - 3) * 0.06, [Math.sin(a) * 0.3, 0.4, -0.05], [-0.25, 0, -a], 5); }
    pairs((k) => { for (let i = 0; i < 2; i++) crystal(b, high(0.7, 1.3, '#5cb8f2', '#ffffff'), 0.07, 0.36, [k * (0.36 + i * 0.05), 0.92 - i * 0.14, -0.08], [-0.3, 0, -k * (0.9 + i * 0.3)], 5); });
    all.add(b.mesh());
    h.add(s.mesh(), place(heart('#b08cff', '#f0e8ff', 0.075), [0, 0.35, 0.4], [-0.5, 0, 0]));
  },
  (h, all) => { // a sprout on its head and a hill on its back
    const s = new Painted(), b = new Painted();
    s.add(tube([[0, 0.45, -0.05], [0.05, 0.66, -0.05], [-0.02, 0.88, -0.03]], taper(0.06, 0.035), { steps: 6, sides: 7 }), '#7a4e42', [0, 0, 0]);
    for (const [x, y, z, r] of [[0, 1.02, -0.03, 0.22], [0.19, 0.93, 0, 0.15], [-0.18, 0.93, 0.02, 0.16]]) s.add(ball(r, 10, 7), high(0.8, 1.25, '#f98fbd', '#ffe0ee'), [x, y, z], [1.1, 0.85, 1]);
    pairs((k, m) => s.add(tube(m([[0.24, 0.4, -0.06], [0.4, 0.6, -0.1], [0.52, 0.8, -0.05]]), taper(0.06, 0.02), { steps: 6, sides: 7 }), '#ffd23d', [0, 0, 0]).add(feather(0.22, 0.13), '#8fe08a', [k * 0.41, 0.6, -0.08], 1, [0, 0, -k * 1.2]));
    b.add(ball(0.34, 11, 8), '#8fdc6a', [0, 0.98, -0.36], [1.1, 0.6, 1]).add(facets(cone(0.24, 0.5, 6)), high(0.9, 1.5, '#6f6cb8', '#e6e6ff'), [0.04, 1.24, -0.42]).add(facets(cone(0.14, 0.3, 6)), high(0.9, 1.4, '#6f6cb8', '#c9c6f2'), [-0.2, 1.12, -0.4]);
    all.add(b.mesh());
    h.add(s.mesh());
  },
  (h, all, stage, look) => { // three heads already, each with its own mind
    const crown = (g, colors, style) => {
      const s = new Painted();
      pairs((k, m) => {
        if (style === 2) for (const [x, l, a] of [[0.12, 0.42, 0.2], [0.26, 0.32, 0.7]]) crystal(s, out(0, 0.3, 0.7, ...colors), 0.07, l, [k * x, 0.4, -0.05], [-0.25, 0, -k * a], 5);
        else s.add(tube(m(style ? [[0.18, 0.4, -0.08], [0.28, 0.66, -0.2], [0.24, 0.95, -0.14]] : [[0.24, 0.36, -0.06], [0.46, 0.46, -0.08], [0.46, 0.72, 0]]), taper(0.085, 0.015), { steps: 8, sides: 8 }), down(8, 8, colors), [0, 0, 0]);
      });
      g.add(s.mesh());
    };
    const powers = [['#c81f2e', '#ff8a1f', '#ffe04f'], ['#6a3fe0', '#c99bff', '#ffe6ff'], ['#1f8fe8', '#5fe0ff', '#ffffff']];
    crown(h, powers[1], 1);
    const necks = new Painted(), sides = [];
    for (const k of [-1, 1]) {
      const twin = dragon({ ...look, stage, iris: k < 0 ? '#ff8a1f' : '#3fd0ff' }).userData, g = twin.head;
      crown(g, powers[k + 1], k + 1);
      g.position.set(k * 0.8, 1.02, 0.2); g.rotation.set(0, k * 0.3, -k * 0.12); g.scale.setScalar(0.7);
      necks.add(tube([[k * 0.2, 0.7, 0.02], [k * 0.55, 0.62, 0.08], [k * 0.79, 0.95, 0.12]], taper(0.24, 0.16), { steps: 6, sides: 10 }), look.skin, [0, 0, 0]);
      all.add(g); sides.push([g, twin.eye, k]);
      for (const o of [twin.tail, ...twin.flaps, ...twin.all.children]) if (o !== g) o.traverse((q) => q.geometry?.dispose());
    }
    all.add(necks.mesh());
    return (t) => { for (const [g, eye, k] of sides) { g.rotation.y = k * 0.38 + Math.sin(t * 0.9 + k) * 0.16; eye.scale.y = (t + k) % 5 < 0.12 ? 0.1 : 1; } };
  },
  (h, all) => { // a small cap, one quill, and a first book
    const s = new Painted(), b = new Painted();
    s.add(cyl(0.24, 0.29, 0.16, 14), '#2b2a4a', [0, 0.5, -0.03]).add(brick(0.74, 0.05, 0.74, 0.02), '#38376a', [0, 0.6, -0.03], 1, [0, HALF / 2, 0]).add(tube([[0, 0.64, -0.03], [0.28, 0.63, 0.12], [0.42, 0.56, 0.2], [0.43, 0.38, 0.22]], taper(0.018, 0.018), { steps: 8, sides: 6 }), GOLD, [0, 0, 0]).add(cone(0.055, 0.17, 8), GOLD, [0.43, 0.3, 0.22]).add(feather(0.8, 0.23), out(-0.4, 0.2, 0.9, '#3f63b8', '#ffffff'), [-0.42, 0.18, -0.12], 1, [-0.3, 0, 0.55]);
    openBook(b, 0.62, '#2f8f86');
    all.add(place(b.mesh(), [0, 0.6, 0.72], [-0.5, 0, 0]));
    h.add(s.mesh());
  },
];
const IRIS = ['#ff7a1f', '#ffe28a', '#8f6bf0', '#ffb52e', '#b06bff', '#2fa89a'];
export function little(n, look, stage) {
  const g = dragon({ ...look, stage, iris: IRIS[n] }), d = g.userData;
  d.tick = HINTS[n](d.head, d.all, stage, look);
  return g;
}
// Its soft light would turn a cut-out portrait, or its shadow, into a blot.
export const hideLight = (g) => g.traverse((o) => { if (o.material === veil) o.visible = false; });
// For the rivals, who are built the same way (rivals.js).
export { HALF, TAU, INK, GOLD, blend, Painted, high, out, down, halo, feather, crystal, facets, spark, limb, skull, pairs, stare, heart, place, mirrored };
