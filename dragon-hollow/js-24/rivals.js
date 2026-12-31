// The Know-It-Alls: four rival dragons who come to the hollow one week at a time (battle.js has their manners).
// Each has a body plan of its own, like the legendary dragons, and is built from the same pieces.
import * as T from '../vendor/three.min.js';
import { ball, dome, cyl, cone, ring, brick } from './toon.js';
import { slab } from './dragon.js';
import { along, tube, taper } from './curves.js';
import { HALF, TAU, INK, GOLD, blend, Painted, high, out, down, halo, feather, facets, spark, limb, skull, pairs, stare, heart, place, mirrored } from './legends.js';

const flat = (points) => points.map(([x, y]) => [x, y, 0]);
const box = (w, h, d) => new T.BoxGeometry(w, h, d);

// ---------- Grudge, the Iron Dragon: plate armor over a furnace, with smoke stacks for a crest ----------
function iron() {
  const all = new T.Group(), s = new Painted(), fire = new Painted(), hide = high(0, 3, '#2a2530', '#4a3f4c', '#5d4a50'), steel = high(0, 3.6, '#4b5568', '#7f8ea6', '#c3d0e0'), rust = high(0, 3, '#7d3518', '#c25a24', '#f08a3c'), rivet = '#ffd9a0', claw = '#e8edf5';
  const hot = (r) => out(0, 0, r, '#fffbe0', '#ffe04f', '#ff8a1f', '#e8321f');
  s.add(ball(1, 20, 14), hide, [0, 1.35, -0.45], [1.15, 1.0, 1.5]).add(ball(0.95, 18, 13), hide, [0, 1.62, 0.5], [1.22, 1.08, 0.95]);
  // The furnace door in its chest, with fire behind the bars.
  s.add(cyl(0.72, 0.8, 0.3, 8), rust, [0, 1.42, 1.28], 1, [HALF - 0.08, 0, 0]).add(ring(0.62, 0.1, TAU, 24), steel, [0, 1.42, 1.44], 1, [-0.08, 0, 0]);
  fire.add(cyl(0.58, 0.58, 0.04, 24), (x, y) => blend('#fff6c0', '#ffd23d', '#ff7a1f')(Math.hypot(x, y - 1.3) / 0.62), [0, 1.42, 1.45], 1, [HALF - 0.08, 0, 0]);
  for (const x of [-0.36, -0.12, 0.12, 0.36]) s.add(cyl(0.045, 0.045, 1.1 - Math.abs(x) * 0.8, 7), '#2a2530', [x, 1.42, 1.5]);
  for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + 0.39; s.add(ball(0.06, 7, 5), rivet, [Math.cos(a) * 0.73, 1.42 + Math.sin(a) * 0.73, 1.44]); }
  // Overlapping plates over the back, each with an edge that glows where the heat leaks out.
  for (let i = 0; i < 5; i++) {
    const z = 0.72 - i * 0.52, r = [1.2, 1.36, 1.38, 1.26, 1.02][i], y = [1.6, 1.52, 1.45, 1.36, 1.22][i];
    const g = new T.CylinderGeometry(r, r * 1.05, 0.62, 16, 1, false, -HALF * 1.12, Math.PI * 1.12);
    s.add(g, i % 2 ? steel : high(0.8, 3, '#5b4a50', '#8d99ae', '#dfe8f2'), [0, y, z], 1, [HALF + 0.14, 0, 0]);
    s.add(dome(r * 0.99, 16), steel, [0, y, z - 0.02], [1, 1, 0.32]);
    fire.add(ring(r * 0.99, 0.035, Math.PI, 26), '#ff8a1f', [0, y + 0.02, z - 0.35]);
    for (const a of [0.5, 1.05, 1.57, 2.09, 2.64]) s.add(ball(0.062, 7, 5), rivet, [Math.cos(a) * r * 1.03, y + Math.sin(a) * r * 1.03, z + 0.16]);
    if (i > 1) s.add(cone(0.2, 0.62, 4), steel, [0, y + r + 0.2, z], [0.55, 1, 1], [-0.45, 0, 0]);
  }
  pairs((k, m) => {
    // Pistons for legs, on great iron feet.
    for (const [x, z, y] of [[0.92, 0.72, 1.4], [0.86, -1.15, 1.2]]) {
      s.add(tube(m([[x, y, z - 0.05], [x + 0.16, 0.85, z + 0.12], [x + 0.08, 0.3, z + 0.06]]), taper(0.44, 0.33), { steps: 8, sides: 12 }), hide, [0, 0, 0])
        .add(cyl(0.44, 0.52, 0.5, 8), steel, [k * (x + 0.1), 0.42, z + 0.08]).add(ring(0.49, 0.06, TAU, 16), rust, [k * (x + 0.1), 0.66, z + 0.08], 1, [HALF, 0, 0])
        .add(brick(0.94, 0.28, 1.05, 0.1), steel, [k * (x + 0.1), 0.15, z + 0.24]);
      for (let i = -1; i < 2; i++) s.add(cone(0.12, 0.4, 4), claw, [k * (x + 0.1) + i * 0.29, 0.13, z + 0.9], [1, 1, 0.8], [HALF, 0, 0]);
      s.add(cyl(0.07, 0.07, 0.8, 8), '#dfe8f2', [k * (x + 0.5), 0.9, z - 0.1], 1, [0.2, 0, -k * 0.12]).add(cyl(0.12, 0.12, 0.4, 8), rust, [k * (x + 0.52), 1.12, z - 0.14], 1, [0.2, 0, -k * 0.12]);
    }
    // Shoulder shields with a spike.
    s.add(dome(0.72, 16), steel, [k * 1.08, 1.72, 0.66], [0.85, 0.72, 1.05], [0, 0, -k * 1.0]).add(ring(0.7, 0.07, TAU, 22), rust, [k * 1.08, 1.72, 0.66], [1.05, 0.85, 1], [HALF, k * 1.0, 0]).add(cone(0.2, 0.75, 6), claw, [k * 1.86, 2.2, 0.66], 1, [0, 0, -k * 0.95]);
    for (let i = 0; i < 4; i++) { const a = -0.9 + i * 0.6; s.add(ball(0.06, 7, 5), rivet, [k * (1.5 - Math.abs(a) * 0.1), 2.03, 0.66 + a * 0.6]); }
    // Smoke stacks.
    const at = [k * 0.62, 3.0, -0.5];
    s.add(cyl(0.2, 0.27, 1.15, 12), hide, at, 1, [-0.28, 0, -k * 0.2]).add(ring(0.24, 0.06, TAU, 16), rust, [at[0] + k * 0.1, at[1] + 0.54, at[2] - 0.15], 1, [HALF - 0.28, k * 0.2, 0]).add(ring(0.25, 0.045, TAU, 16), steel, at, 1, [HALF - 0.28, k * 0.2, 0]);
    fire.add(cyl(0.18, 0.18, 0.03, 14), '#ffb52e', [at[0] + k * 0.125, at[1] + 0.58, at[2] - 0.165], 1, [-0.28, 0, -k * 0.2]);
  });
  const neck = [[0, 2.0, 0.6], [0, 2.4, 1.0], [0, 2.75, 1.25], [0, 2.95, 1.55]];
  s.add(tube(neck, taper(0.62, 0.36), { steps: 9, sides: 14 }), hide, [0, 0, 0]);
  for (let i = 0; i < 4; i++) { const p = along(neck, 0.12 + i * 0.24); s.add(ring(0.6 - i * 0.07, 0.12, TAU, 20), i % 2 ? rust : steel, p.toArray(), 1, [HALF - 0.85, 0, 0]); }
  all.add(s.mesh(), fire.glow());

  // A tail of links, and a wrecking ball.
  const t = new Painted(), path = [[0, 0, 0.1], [0.35, -0.25, -0.6], [1.15, -0.4, -0.9], [1.95, -0.25, -0.55], [2.3, 0.25, 0.05]];
  for (let i = 0; i < 9; i++) { const p = along(path, i / 9), r = 0.46 - i * 0.027; t.add(cyl(r * 0.8, r, 0.34, 8), i % 2 ? rust : steel, p.toArray(), 1, [HALF, 0, -i * 0.28, 'XYZ']); }
  t.add(facets(new T.SphereGeometry(0.52, 8, 6)), steel, [2.35, 0.55, 0.2]);
  for (const [x, y, z] of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, 0, 1], [0.7, 0.7, 0.2], [-0.7, 0.7, 0.2], [0.6, -0.3, 0.75], [-0.6, -0.3, 0.75], [0, 0.65, 0.75]]) { const q = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(x, y, z).normalize()), g = cone(0.14, 0.42, 6); g.applyQuaternion(q); t.add(g, claw, [2.35 + x * 0.55, 0.55 + y * 0.55, 0.2 + z * 0.55]); }
  const tail = place(t.mesh(), [0, 1.15, -1.75]); all.add(tail);

  // Wings like fans of blades.
  const flaps = [-1, 1].map((side) => {
    const w = mirrored(side, () => {
      const f = new Painted(), g = new Painted();
      for (let i = 0; i < 6; i++) {
        const a = 0.55 - i * 0.4, l = 2.3 - i * 0.17;
        f.add(slab([[0.2, -0.17], [l * 0.75, -0.27], [l, 0.02], [l * 0.72, 0.2], [0.2, 0.17], [0, 0]], 0.09), out(0.5, 0.5, l, '#5b6578', '#9fb0c6', '#eef4fb'), [0.5, 0.5, i * 0.05], 1, [0, 0, a]);
        g.add(slab([[l * 0.72, -0.03], [l * 0.72, 0.03], [0.3, 0.03], [0.3, -0.03]].map(([x, y]) => [x - 0.3, y]), 0.02), '#ff9a2e', [0.5 + Math.cos(a) * 0.35, 0.5 + Math.sin(a) * 0.35, i * 0.05 + 0.06], 1, [0, 0, a]);
        f.add(ball(0.07, 7, 5), rivet, [0.5 + Math.cos(a) * l * 0.78, 0.5 + Math.sin(a) * l * 0.78, i * 0.05 + 0.05]);
      }
      f.add(tube(flat([[0, 0], [0.2, 0.35], [0.5, 0.5]]), taper(0.2, 0.17), { steps: 5, sides: 9 }), rust, [0, 0, 0]).add(cyl(0.28, 0.28, 0.5, 10), steel, [0.5, 0.5, 0.12], 1, [HALF, 0, 0]);
      const mesh = f.mesh(); mesh.add(g.glow()); return mesh;
    });
    place(w, [side * 0.75, 2.2, -0.35]); all.add(w); return w;
  });

  const h = new Painted(), glow = new Painted(), mask = high(-0.4, 0.6, '#5b6578', '#9fb0c6', '#e3ecf6');
  skull(h, high(-0.3, 0.5, '#3a3440', '#5d4a50'), '#4a3f4c', '#c25a24', { fangs: '#ffffff' });
  // A helmet riveted down the snout, and a jaw like an anvil.
  h.add(dome(0.44, 14), mask, [0, 0.1, -0.05], [1.02, 0.95, 1.12]).add(slab([[0.17, 0], [0.12, 0.62], [-0.12, 0.62], [-0.17, 0], [0, 0]], 0.12), mask, [0, 0.21, 0.3], 1, [HALF + 0.17, 0, 0])
    .add(brick(0.66, 0.24, 0.62, 0.08), steel, [0, -0.33, 0.5], 1, [0.06, 0, 0]).add(cone(0.13, 0.4, 4), steel, [0, -0.35, 0.95], [1.6, 1, 0.8], [HALF, 0, 0]);
  pairs((k, m) => {
    h.add(tube(m([[0.3, 0.28, -0.05], [0.72, 0.36, -0.1], [1.02, 0.6, 0.15], [1.0, 0.92, 0.48]]), taper(0.17, 0.02), { steps: 12, sides: 9 }), down(9, 12, ['#7d3518', '#c25a24', '#ffd9a0', '#ffffff']), [0, 0, 0]).add(ring(0.17, 0.05, TAU, 14), steel, [k * 0.44, 0.3, -0.06], 1, [0, HALF, 0]);
    for (let i = 0; i < 3; i++) h.add(cone(0.05, 0.2, 5), '#ffffff', [k * (0.27 - i * 0.02), -0.15, 0.42 + i * 0.15]);
    for (const [y, l, a] of [[0, 0.5, 1.2], [-0.16, 0.42, 1.65]]) h.add(cone(0.13, l, 4), steel, [k * (0.36 + l * 0.3), y, -0.18], [0.8, 1, 0.4], [-0.4, 0, -k * a]);
    h.add(ball(0.05, 7, 5), rivet, [k * 0.1, 0.24, 0.5]).add(ball(0.05, 7, 5), rivet, [k * 0.09, 0.15, 0.78]);
    glow.add(cone(0.05, 0.24, 6), '#ff8a1f', [k * 0.12, 0.04, 0.98], 1, [HALF, 0, k * 0.3]);
  });
  h.add(slab([[0.1, 0], [0.3, 0.5], [0.12, 0.42], [0, 0.72], [-0.12, 0.42], [-0.3, 0.5], [-0.1, 0], [0, 0]], 0.1), GOLD, [0, 0.42, 0.05], 1, [-0.3, 0, 0]);
  const head = place(h.mesh(), [0, 3.05, 1.6], [0.08, 0, 0], 1.25); head.add(glow.glow()); const eye = stare('#ff7a1f', head, 0.78); all.add(head);
  all.add(place(halo(1.5, '#ff9a2e', 0.6), [0, 1.42, 1.6]), place(halo(3, '#ff7a3c', 0.45), [0, 2.2, -1.4]));
  const gem = heart('#ff5a1f', '#ffe04f', 0.12); all.add(place(gem, [0, 2.2, 1.42], [-0.5, 0, 0]));
  return { all, head, tail, eye, flaps, gem, mouth: [0, 2.8, 2.7], wide: 1.6, fold: 0.5, height: 4.6 };
}

// ---------- Vesper, the Dusk Moth: velvet wings with eyes of their own, a ruff of fur, and feelers like ferns ----------
function moth() {
  const all = new T.Group(), s = new Painted(), fur = high(0, 3.6, '#5a3a78', '#8f62a8', '#d9a5c9', '#ffe3e6'), dark = high(0, 3, '#2f1f4a', '#5a3a78'), cream = '#ffeede', claw = '#ffe28a';
  const spine = [[0, 0.75, -0.9], [0, 0.95, -0.55], [0, 1.35, -0.15], [0, 1.95, 0.08], [0, 2.5, 0.1], [0, 2.9, 0.25]], girth = (k) => 0.44 + Math.sin(Math.min(1, k * 1.25) * Math.PI) * 0.16 - k * 0.14;
  s.add(tube(spine, girth, { steps: 18, sides: 14 }), fur, [0, 0, 0]);
  // Tufts, thick as a winter coat.
  const tuft = (p, dir, l, w, c) => { const g = cone(w, l, 5), q = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), dir.normalize()); g.translate(0, l / 2, 0); g.applyQuaternion(q); s.add(g, c, p); };
  for (let row = 0; row < 7; row++) for (let i = 0; i < 9; i++) { const k = 0.86 - row * 0.085, a = (i + (row % 2) * 0.5) * TAU / 9, p = along(spine, k), r = girth(k), n = new T.Vector3(Math.sin(a), 0, Math.cos(a)); tuft([p.x + n.x * r * 0.75, p.y, p.z + n.z * r * 0.75], n.clone().multiplyScalar(0.75).add(new T.Vector3(0, -0.8, 0)), 0.5, 0.2, high(p.y - 0.4, p.y + 0.1, '#8f62a8', row < 3 ? cream : '#e8b8d4')); }
  for (let ringOf = 0; ringOf < 3; ringOf++) for (let i = 0; i < 13; i++) { const a = (i + ringOf * 0.5) * TAU / 13, n = new T.Vector3(Math.sin(a), 0, Math.cos(a)); tuft([n.x * 0.3, 2.72 - ringOf * 0.13, 0.17 + n.z * 0.3], n.clone().add(new T.Vector3(0, 0.45 - ringOf * 0.6, 0)), 0.72 - ringOf * 0.04, 0.17, out(0, 2.5, 1.1, '#e8a8c8', cream, '#ffffff')); }
  pairs((k, m) => {
    s.add(ball(0.4, 12, 9), dark, [k * 0.36, 0.62, -0.5], [0.8, 1.05, 1.2]);
    limb(s, m([[0.42, 0.65, -0.3], [0.56, 0.45, 0.05], [0.5, 0.16, 0.05]]), [0.26, 0.13], dark, claw);
    // Two pairs of slim arms, the upper ones folded as if it kept a secret.
    s.add(tube(m([[0.42, 2.05, 0.2], [0.86, 1.72, 0.45], [0.55, 1.62, 0.9], [0.16, 1.85, 1.02]]), taper(0.13, 0.07), { steps: 10, sides: 8 }), dark, [0, 0, 0]).add(tube(m([[0.42, 1.5, 0.2], [0.92, 1.05, 0.5], [0.72, 0.78, 0.92]]), taper(0.12, 0.06), { steps: 8, sides: 8 }), dark, [0, 0, 0]);
    for (let i = 0; i < 3; i++) s.add(cone(0.03, 0.18, 5), claw, [k * (0.18 - i * 0.03), 1.92 - i * 0.07, 1.12], 1, [HALF - 0.5, 0, 0]).add(cone(0.03, 0.18, 5), claw, [k * (0.72 + (i - 1) * 0.07), 0.72, 1.0], 1, [HALF + 0.5, 0, 0]);
  });
  all.add(s.mesh());
  const t = new Painted(), path = [[0, 0, 0.1], [0.3, -0.2, -0.45], [1.0, -0.3, -0.6], [1.6, 0, -0.35], [1.8, 0.55, -0.1]];
  t.add(tube(path, taper(0.36, 0.1), { steps: 16, sides: 10 }), down(10, 16, ['#8f62a8', '#5a3a78', '#c98bb8', '#5a3a78', '#ffd9e8']), [0, 0, 0]);
  for (let i = -3; i <= 3; i++) t.add(feather(0.85 - Math.abs(i) * 0.1, 0.24), out(1.8, 0.55, 0.9, '#c98bb8', '#ffe3e6', '#ffffff'), [1.8, 0.5, -0.1], 1, [0, 0, -0.25 - i * 0.36]);
  const tail = place(t.mesh(), [0, 0.8, -1.05]); all.add(tail);

  // The wings: an upper and a lower, scalloped, banded, with a great staring eye on each.
  const petal = (n, r, lobe, squash, a0) => Array.from({ length: n + 1 }, (_, i) => { const a = (i / n) * TAU + a0, w = 1 + Math.sin(i * Math.PI * 0.66) * lobe; return [Math.cos(a) * r * w, Math.sin(a) * r * squash * w]; });
  const eyeSpot = (f, x, y, r, z) => { for (const d of [-1, 1]) [[1, '#2f1f4a'], [0.86, '#ffd76a'], [0.66, '#ff7fa8'], [0.5, '#3fc7c0'], [0.36, '#1d1430']].forEach(([q, c], i) => f.add(cyl(r * q, r * q, 0.02, 22), c, [x, y, d * (z + i * 0.012)], [1, 1, 1.12], [HALF, 0, 0])); };
  const flaps = [-1, 1].map((side) => {
    const w = mirrored(side, () => {
      const f = new Painted(), g = new Painted(), bands = blend('#4a2f78', '#9a4fa8', '#e8709a', '#ffab80', '#ffe0a8', '#c96fb8', '#7a4fb0'), paint = (cx, cy, r) => (x, y) => { const q = Math.hypot(x - cx, (y - cy) * 1.1) / r, a = Math.atan2(y - cy, x - cx); return bands(Math.min(1, q + Math.sin(a * 16) * 0.018)); };
      const fan = (tips, hub, r) => { // a web with many corners, so the colors have somewhere to change
        const v = [], ix = [], rows = 9, line = Array.from({ length: 49 }, (_, i) => along(tips, i / 48));
        for (let j = 0; j <= rows; j++) line.forEach((p, i) => { const q = j / rows, edge = 1 + (j === rows ? Math.abs(Math.sin(i * 0.52)) * 0.06 : 0); v.push(hub[0] + (p.x - hub[0]) * q * edge, hub[1] + (p.y - hub[1]) * q * edge, 0); if (j && i) { const n = line.length, a = j * n + i; ix.push(a - n - 1, a - 1, a, a - n - 1, a, a - n); } });
        for (const d of [0.02, -0.02]) { const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(new Float32Array(v), 3)); geo.setIndex(d > 0 ? ix : [...ix].reverse()); geo.computeVertexNormals(); f.add(geo, paint(...hub, r), [0, 0, d]); }
      };
      fan(flat([[0.1, 0.35], [0.9, 1.75], [2.1, 2.55], [2.95, 2.35], [2.8, 1.35], [2.3, 0.45], [1.3, -0.1], [0.1, -0.1]]), [0, 0], 3.7);
      fan(flat([[0.2, 0.15], [1.3, 0.1], [2.15, -0.35], [2.35, -1.15], [1.75, -1.75], [1.05, -1.6], [0.5, -0.9], [0.05, -0.2]]), [0, 0], 2.75);
      // A dark hem, so the wings stand out against any sky.
      for (const [line, r] of [[[[2.95, 2.38], [2.8, 1.35], [2.3, 0.45], [1.3, -0.1]], 0.055], [[[1.3, 0.1], [2.15, -0.35], [2.35, -1.15], [1.75, -1.75], [1.05, -1.6], [0.5, -0.9], [0.05, -0.2]], 0.05]]) f.add(tube(flat(line), taper(r, r), { steps: 26, sides: 6 }), '#4a2f78', [0, 0, 0], [1.03, 1.03, 1]);
      eyeSpot(f, 1.95, 1.45, 0.48, 0.04); eyeSpot(f, 1.42, -0.75, 0.36, 0.04);
      f.add(tube(flat([[0, 0], [0.9, 1.72], [2.1, 2.55], [2.98, 2.4]]), taper(0.13, 0.04), { steps: 12, sides: 8 }), cream, [0, 0, 0]);
      for (let i = 0; i < 9; i++) { const p = along(flat([[2.95, 2.3], [2.8, 1.35], [2.3, 0.45], [1.5, 0]]), i / 8); for (const z of [-0.05, 0.05]) g.add(spark(0.07 + (i % 2) * 0.04), '#fff0c0', [p.x * 0.92, p.y * 0.92, z]); }
      const mesh = f.mesh(); mesh.add(g.glow()); return mesh;
    });
    place(w, [side * 0.25, 2.05, -0.3], [0, 0, 0], 0.98); all.add(w); return w;
  });

  const h = new Painted(); skull(h, high(-0.3, 0.5, '#8f62a8', '#d9a5c9', '#ffe3e6'), cream, '#5a3a78', { snout: 0.72, gentle: true });
  pairs((k, m) => {
    // Feelers like ferns.
    const stem = m([[0.14, 0.32, 0.12], [0.36, 0.85, 0.12], [0.85, 1.25, 0.05], [1.4, 1.3, 0.1]]);
    h.add(tube(stem, taper(0.045, 0.012), { steps: 12, sides: 6 }), '#5a3a78', [0, 0, 0]);
    for (let i = 1; i < 14; i++) { const q = i / 14, p = along(stem, q), l = 0.12 + Math.sin(q * Math.PI) * 0.3; for (const d of [-1, 1]) h.add(feather(l, 0.07, 0.02), out(p.x, p.y, 0.45, '#c98bb8', '#ffe3a0'), p.toArray(), 1, [0, 0, -k * (0.6 + q * 0.9) + d * 0.95]); }
    for (let i = 0; i < 4; i++) h.add(feather(0.62 - i * 0.07, 0.24), out(0, 0, 0.95, '#c98bb8', cream, '#ffffff'), [k * 0.26, 0.14 - i * 0.13, -0.08], 1, [-0.4, 0, -k * (0.95 + i * 0.4)]);
  });
  h.add(spark(0.13), GOLD, [0, 0.36, 0.3], 1, [-0.6, 0, 0]);
  // A veil it can hide behind.
  const head = place(h.mesh(), [0, 3.08, 0.42], [0.12, 0, 0], 1.25), eye = stare('#3fc7c0', head, 0.95); all.add(head);
  // Lanterns of dusk that circle it, and the lamp it will not explain.
  const lights = new T.Group(), l = new Painted();
  for (let i = 0; i < 9; i++) { const a = i * TAU / 9; l.add(spark(0.1 + (i % 3) * 0.05), i % 2 ? '#ffe3a0' : '#9ff0e8', [Math.cos(a) * 2.6, 1.6 + (i % 4) * 0.75, Math.sin(a) * 2.1], 1, [0, 0, a]); }
  lights.add(l.glow()); all.add(lights, place(halo(3.4, '#ff9fd0', 0.55), [0, 2.4, -0.9]));
  const gem = new T.Group(); gem.add(new Painted().add(ball(0.19, 14, 10), high(-0.2, 0.2, '#9ff0e8', '#ffffff')).glow(), halo(0.6, '#9ff0e8', 0.8)); all.add(place(gem, [0, 2.02, 1.12]));
  return { all, head, tail, eye, flaps, gem, mouth: [0, 2.95, 1.4], wide: 1.7, fold: 0.3, height: 4.7, tick: (q) => { lights.rotation.y = q * 0.3; } };
}

// ---------- Jinx, the Jester: patchwork and bells, a hand of cards for wings, three balls that never land ----------
function jester() {
  const all = new T.Group(), s = new Painted(), A = '#d92f6f', B = '#2fb39a', C = '#ffcf3d', night = '#33205a', cream = '#fff3dc';
  const paint = (n, c1, c2) => (x, y, z) => new T.Color((Math.floor((Math.atan2(x, z) / TAU + 1) * n + y * 1.7) + Math.floor((Math.atan2(x, z) / TAU + 1) * n - y * 1.7)) % 2 ? c1 : c2);
  // One side is red, the other green, all the way down.
  const halves = (x, y, z) => new T.Color(x > 0 ? A : B), other = (x) => new T.Color(x > 0 ? B : A);
  const spine = [[0, 1.0, -0.55], [0, 1.2, -0.3], [0, 1.7, 0.0], [0, 2.2, 0.08], [0, 2.75, -0.02], [0, 3.2, 0.14]], girth = (k) => (k < 0.45 ? 0.4 + Math.sin(k / 0.45 * Math.PI * 0.7) * 0.12 : 0.5 - 0.3 * Math.min(1, (k - 0.45) / 0.35));
  s.add(tube(spine, girth, { steps: 26, sides: 20 }), halves, [0, 0, 0]).add(ball(0.45, 16, 12), other, [0, 1.0, -0.52]);
  // Diamonds down the front.
  for (let row = 0; row < 5; row++) for (let i = -1; i <= 1; i++) { if ((row % 2) === Math.abs(i) % 2) continue; const k = 0.24 + row * 0.085, p = along(spine, k), r = girth(k), a = i * 0.62; s.add(new T.SphereGeometry(0.17, 4, 2), (row + i) % 2 ? cream : C, [Math.sin(a) * r, p.y, p.z + Math.cos(a) * r], [0.8, 1.35, 0.22], [0, a, 0]); }
  const bell = (S, p, r = 0.11) => S.add(ball(r, 9, 7), C, p).add(ring(r * 0.98, r * 0.16, TAU, 10), '#e09a1f', p, 1, [HALF, 0, 0]).add(ball(r * 0.28, 6, 5), INK, [p[0], p[1] - r * 0.55, p[2] + r * 0.7]);
  // A ruff in two layers, with a bell on every point.
  for (let layer = 0; layer < 2; layer++) for (let i = 0; i < 9; i++) { const a = (i + layer * 0.5) * TAU / 9, l = 0.78 - layer * 0.16, y = 2.66 + layer * 0.1; s.add(slab([[0.2, l * 0.45], [0, l], [-0.2, l * 0.45], [-0.12, 0], [0.12, 0], [0, 0]].slice(0, 5).concat([[0, 0]]), 0.05), [i % 2 ? A : C, i % 2 ? cream : B][layer], [Math.sin(a) * 0.16, y, 0.02 + Math.cos(a) * 0.16], 1, [HALF + 0.35, a, 0, 'YXZ']); if (!layer) bell(s, [Math.sin(a) * 0.92, y - 0.32, 0.02 + Math.cos(a) * 0.92], 0.085); }
  pairs((k, m) => {
    const mine = k > 0 ? B : A, his = k > 0 ? A : B;
    s.add(ball(0.42, 13, 10), mine, [k * 0.36, 0.95, -0.35], [0.85, 1.15, 1.1]);
    limb(s, m([[0.42, 0.95, -0.2], [0.62, 0.62, 0.18], [0.5, 0.42, -0.12], [0.55, 0.16, 0.05]]), [0.27, 0.12], mine, cream);
    // Shoes that curl.
    s.add(tube(m([[0.55, 0.1, -0.05], [0.6, 0.1, 0.42], [0.64, 0.2, 0.72], [0.64, 0.46, 0.76]]), taper(0.22, 0.05), { steps: 9, sides: 9 }), his, [0, 0, 0]); bell(s, [k * 0.64, 0.5, 0.72], 0.095);
    // One hand up to juggle, the other holding a card behind... well, in front of its back.
    const arm = k < 0 ? [[-0.38, 2.3, 0.05], [-0.95, 2.05, 0.3], [-1.25, 2.4, 0.75], [-1.15, 2.72, 0.95]] : [[0.38, 2.3, 0.05], [0.95, 1.9, 0.3], [0.9, 1.72, 0.85], [0.6, 1.9, 1.05]];
    s.add(tube(arm, taper(0.17, 0.09), { steps: 10, sides: 9 }), his, [0, 0, 0]).add(ball(0.13, 9, 7), cream, arm[3]).add(ring(0.13, 0.05, TAU, 14), C, along(arm, 0.85).toArray(), 1, [1, k * 0.4, 0]);
    for (let i = 0; i < 3; i++) s.add(cone(0.04, 0.2, 6), cream, [arm[3][0] + (i - 1) * 0.08, arm[3][1] + 0.14, arm[3][2] + 0.04], 1, [0.25, 0, (1 - i) * 0.35]);
  });
  all.add(s.mesh());

  const suit = (S, kind, x, y, z, r, c, turn = 0) => S.at([x, y, z], 0, r, () => {
    const add = (g, p, sc, rot = 0) => S.add(g, c, p, sc, [0, 0, rot]);
    if (kind === 0) { for (const k of [-1, 1]) add(ball(0.5, 8, 6), [k * 0.38, 0.25, 0], [1, 1, 0.12]); add(cone(0.82, 1.1, 4), [0, -0.38, 0], [1, 1, 0.08], Math.PI); }
    if (kind === 1) add(new T.SphereGeometry(0.8, 4, 2), [0, 0, 0], [0.8, 1.2, 0.08]);
    if (kind === 2) { for (const k of [-1, 1]) add(ball(0.42, 8, 6), [k * 0.42, -0.18, 0], [1, 1, 0.12]); add(ball(0.42, 8, 6), [0, 0.42, 0], [1, 1, 0.12]); add(cone(0.3, 0.8, 4), [0, -0.5, 0], [1, 1, 0.1]); }
    if (kind === 3) { for (const k of [-1, 1]) add(ball(0.46, 8, 6), [k * 0.38, -0.12, 0], [1, 1, 0.12]); add(cone(0.8, 1.1, 4), [0, 0.45, 0], [1, 1, 0.08]); add(cone(0.3, 0.7, 4), [0, -0.55, 0], [1, 1, 0.1]); }
  });
  const flaps = [-1, 1].map((side) => {
    const w = mirrored(side, () => {
      const f = new Painted();
      for (let i = 0; i < 5; i++) {
        const a = 0.28 - i * 0.42, l = 2.55 - Math.abs(i - 1.2) * 0.16, z = i * 0.055, dir = [-Math.sin(a + 0.0), Math.cos(a)], mid = [0.12 + Math.sin(-a) * l * 0.62, Math.cos(a) * l * 0.62], c = i % 2 ? '#2a1f4a' : '#d92f3f';
        f.add(box(0.98, 1.5, 0.05), '#d9b98a', [mid[0], mid[1], z], 1, [0, 0, a]).add(box(0.9, 1.42, 0.058), i % 2 ? '#e8dcff' : '#ffffff', [mid[0], mid[1], z], 1, [0, 0, a]);
        f.add(tube(flat([[0, 0], [dir[0] * l * 0.45 + 0.05, dir[1] * l * 0.45]]), taper(0.09, 0.05), { steps: 3, sides: 7 }), night, [0, 0, z]);
        for (const d of [-1, 1]) { suit(f, i % 4, mid[0], mid[1], z + d * 0.035, 0.26, c); const q = [-0.32, 0.52]; suit(f, i % 4, mid[0] + Math.cos(a) * q[0] - Math.sin(a) * q[1], mid[1] + Math.sin(a) * q[0] + Math.cos(a) * q[1], z + d * 0.035, 0.1, c); }
      }
      f.add(ball(0.2, 10, 8), C, [0.05, 0.05, 0.12]);
      return f.mesh();
    });
    place(w, [side * 0.3, 2.15, -0.35], [0, 0, 0], 1.05); all.add(w); return w;
  });
  const t = new Painted(), path = [[0, 0, 0.1], [-0.3, -0.25, -0.5], [-1.1, -0.35, -0.75], [-1.75, 0, -0.45], [-1.7, 0.6, -0.2], [-1.25, 0.75, -0.1], [-1.2, 0.4, -0.05]];
  t.add(tube(path, taper(0.32, 0.07), { steps: 28, sides: 10 }), (x, y, z, n, i) => new T.Color(Math.floor(i / 11 / 3) % 2 ? A : cream), [0, 0, 0]); bell(t, [-1.2, 0.26, -0.05], 0.17);
  const tail = place(t.mesh(), [0, 1.0, -0.7]); all.add(tail);

  const h = new Painted(), face = high(-0.3, 0.5, '#ffe3c0', cream); skull(h, (x, y, z) => (z > 0.2 && Math.abs(x) < 0.3 ? new T.Color(cream) : new T.Color(x > 0 ? A : B)), face, '#e09a1f', { snout: 0.85, gentle: true });
  // A grin from ear to ear, and painted cheeks.
  h.add(tube([[-0.34, 0.02, 0.36], [-0.25, -0.12, 0.62], [0, -0.16, 0.86], [0.25, -0.12, 0.62], [0.34, 0.02, 0.36]], (q) => 0.012 + Math.sin(q * Math.PI) * 0.02, { steps: 16, sides: 6 }), INK, [0, 0, 0]);
  pairs((k, m) => {
    h.add(new T.SphereGeometry(0.09, 4, 2), k > 0 ? B : A, [k * 0.3, -0.03, 0.38], [0.8, 1.7, 0.4], [0, k * 0.8, 0]);
    // The cap: three horns of cloth, each ending in a bell.
    const horn = m([[0.2, 0.3, -0.08], [0.62, 0.78, -0.12], [1.12, 0.72, 0], [1.28, 0.3, 0.12]]);
    h.add(tube(horn, (q) => 0.27 * (1 - q) ** 0.8 + 0.05, { steps: 14, sides: 10 }), k > 0 ? A : B, [0, 0, 0]);
    for (const q of [0.3, 0.52, 0.72]) { const p = along(horn, q); h.add(ring(0.27 * (1 - q) ** 0.8 + 0.055, 0.03, TAU, 14), C, p.toArray(), 1, [0, HALF, k * (1.05 - q * 2.2)]); }
    bell(h, [k * 1.29, 0.2, 0.13], 0.15);
  });
  const mid = [[0, 0.34, -0.12], [0, 0.95, -0.22], [0.05, 1.4, 0.02], [0.02, 1.35, 0.42]];
  h.add(tube(mid, (q) => 0.27 * (1 - q) ** 0.8 + 0.05, { steps: 14, sides: 10 }), C, [0, 0, 0]); bell(h, [0.02, 1.26, 0.5], 0.15);
  h.add(ring(0.39, 0.075, TAU, 24), night, [0, 0.26, -0.04], 1, [HALF - 0.12, 0, 0]);
  for (let i = 0; i < 9; i++) { const a = i * TAU / 9; h.add(new T.SphereGeometry(0.06, 4, 2), C, [Math.sin(a) * 0.46, 0.26 - Math.cos(a) * 0.045, -0.04 + Math.cos(a) * 0.46], [0.8, 1.2, 0.8]); }
  const head = place(h.mesh(), [0, 3.36, 0.24], [0.1, 0, -0.1], 1.18), eye = stare('#9a4fe0', head, 0.95); all.add(head);
  // Juggling: they go round in a tall loop above one hand.
  const juggle = new T.Group(), balls = [[A, C], [B, cream], [C, night]].map(([c, d]) => { const b = new Painted().add(ball(0.21, 14, 10), (x, y, z) => new T.Color(Math.floor((Math.atan2(x, z) / TAU + 1) * 6) % 2 ? c : d)).mesh(); juggle.add(b); return b; }); all.add(place(juggle, [-1.15, 3.55, 1.0]));
  const toss = (q) => balls.forEach((b, i) => { const a = q * 2.2 + i * TAU / 3; b.position.set(Math.cos(a) * 0.42, Math.sin(a) * 0.75, 0); b.rotation.set(a, a * 2, 0); }); toss(0.4);
  all.add(place(halo(3.1, '#ff9fd0', 0.5), [0, 2.9, -0.9]));
  const gem = heart(C, '#fff6c9', 0.13); all.add(place(gem, [0, 2.32, 0.62], [-0.3, 0, 0]));
  return { all, head, tail, eye, flaps, gem, mouth: [0, 3.2, 1.2], wide: 1.6, tumble: 1, spray: 0.9, reach: 2.6, fold: 0.35, height: 5.1, tick: (q) => toss(q + 0.4) };
}

// ---------- Captain Brine, the Kraken Dragon: out of a whirlpool, all arms, with a ship's wheel to steer by ----------
function kraken() {
  const all = new T.Group(), s = new Painted(), skin = high(0, 3.8, '#0f4a66', '#1c7f8c', '#3fc0a8', '#9ff0c8'), under = '#ffd9c0', coral = high(0, 1.4, '#e8486f', '#ff8f7a', '#ffd0b0');
  // The sea it brought along.
  const pool = new Painted(), foam = new Painted(), turn = new T.Group();
  pool.add(cyl(2.35, 2.5, 0.14, 40), out(0, 0, 2.5, '#0b2f4f', '#15627f', '#3fb4c8', '#9fe8ee'), [0, 0.06, 0]);
  s.add(cyl(2.3, 2.42, 0.12, 36), '#4fc0d0', [0, 0.05, 0]);
  for (let i = 0; i < 4; i++) { const arm = Array.from({ length: 9 }, (_, j) => { const q = j / 8, a = i * TAU / 4 + q * 3.2, r = 0.8 + q * 1.4; return [Math.cos(a) * r, 0, Math.sin(a) * r]; }); foam.add(tube(arm, (q) => 0.02 + Math.sin(q * Math.PI) * 0.06, { steps: 26, sides: 6 }), '#e8ffff', [0, 0, 0]); }
  turn.add(foam.glow()); all.add(place(turn, [0, 0.13, 0]));
  for (let i = 0; i < 18; i++) { const a = i * TAU / 18; s.add(ball(0.2 + (i % 3) * 0.06, 9, 7), high(0, 0.4, '#9fe8ee', '#ffffff'), [Math.cos(a) * 2.36, 0.08, Math.sin(a) * 2.36], [1.2, 0.8, 1]); }
  const spine = [[0, 0.1, -0.3], [0, 0.8, -0.35], [0, 1.6, -0.2], [0, 2.3, 0.0], [0, 2.9, 0.05], [0, 3.35, 0.3]], girth = (k) => 0.86 - k * 0.2 - 0.36 * Math.max(0, (k - 0.45) / 0.55);
  s.add(tube(spine, girth, { steps: 22, sides: 16 }), skin, [0, 0, 0]);
  for (let n = 0; n < 8; n++) { const k = 0.2 + n * 0.085, p = along(spine, k), r = girth(k); s.add(ball(1, 12, 7), n % 2 ? under : '#ffc3a8', [0, p.y, p.z + r * 0.72], [r * 0.72, 0.15, r * 0.42], [-0.12, 0, 0]); }
  // Arms, thick and curling, with rows of suckers.
  const arms = [
    [[0.5, 0.6, 0.2], [1.5, 0.35, 0.9], [2.45, 0.5, 0.75], [2.85, 1.3, 0.35], [2.4, 1.85, 0.25], [2.05, 1.5, 0.35]],
    [[0.5, 1.0, -0.2], [1.5, 1.4, -0.3], [2.2, 2.3, -0.4], [2.1, 3.3, -0.35], [2.6, 3.95, -0.2], [3.05, 3.6, -0.1]],
    [[0.35, 0.5, 0.45], [0.7, 0.3, 1.4], [1.35, 0.35, 1.95], [1.8, 0.75, 1.75], [1.6, 1.1, 1.6]],
  ];
  const limbOf = (S, path, r0) => {
    S.add(tube(path, (q) => r0 * (1 - q) + 0.05, { steps: 26, sides: 10 }), down(10, 26, ['#0f5a72', '#1c8f96', '#3fc0a8', '#9ff0c8']), [0, 0, 0]);
    for (let i = 2; i < 13; i++) { const q = i / 13.5, p = along(path, q), v = along(path, Math.min(1, q + 0.02)).sub(along(path, q - 0.02)).normalize(), n = new T.Vector3(0, -0.35, 1).addScaledVector(v, -v.dot(new T.Vector3(0, -0.35, 1))).normalize(), r = r0 * (1 - q) + 0.05; const g = cyl(r * 0.42, r * 0.5, 0.06, 9); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), n)); S.add(g, under, [p.x + n.x * r * 0.97, p.y + n.y * r * 0.97, p.z + n.z * r * 0.97]); }
  };
  limbOf(s, arms[0], 0.42); limbOf(s, arms[2], 0.36); limbOf(s, arms[2].map(([x, y, z]) => [-x * 1.05, y, z * 0.95]), 0.36); limbOf(s, arms[0].map(([x, y, z]) => [-x, y * (x > 2 ? 1.12 : 1), z]), 0.42);
  // It holds a chest of gold, and would like it back, please.
  s.at([-2.25, 2.12, 0.55], 0.35, 0.85, () => { s.add(brick(0.95, 0.5, 0.62, 0.06), '#8a5a3c', [0, 0, 0]).add(cyl(0.31, 0.31, 0.95, 14), '#a5703f', [0, 0.42, -0.26], [1, 1, 1], [0, 0, HALF]).add(brick(0.82, 0.14, 0.46, 0.04), GOLD, [0, 0.27, 0.04]).add(brick(0.17, 0.2, 0.05, 0.02), GOLD, [0, 0.1, 0.33]); for (let i = 0; i < 7; i++) s.add(cyl(0.11, 0.11, 0.04, 10), i % 2 ? '#ffe07a' : GOLD, [-0.32 + i * 0.105, 0.36, 0.08 + (i % 3) * 0.06], 1, [0.5 + i * 0.3, 0, 0.4]); });
  // Coral and barnacles on its shoulders.
  pairs((k) => { for (const [x, y, z, l, a, b] of [[0.55, 2.35, -0.15, 0.7, 0.7, -0.2], [0.62, 2.1, -0.05, 0.5, 1.15, 0.1], [0.45, 2.55, -0.25, 0.6, 0.35, -0.4]]) s.at([k * x, y, z], 0, 1, () => { s.add(tube([[0, 0, 0], [k * Math.sin(a) * l * 0.6, Math.cos(a) * l * 0.6, b * 0.3], [k * Math.sin(a) * l, Math.cos(a) * l + 0.1, b]], taper(0.1, 0.05), { steps: 6, sides: 7 }), coral, [0, 0, 0]).add(ball(0.075, 7, 5), '#ffd0b0', [k * Math.sin(a) * l, Math.cos(a) * l + 0.12, b]).add(tube([[k * Math.sin(a) * l * 0.5, Math.cos(a) * l * 0.5, b * 0.2], [k * Math.sin(a) * l * 0.5, Math.cos(a) * l * 0.5 + 0.3, b * 0.2 + 0.1]], taper(0.07, 0.04), { steps: 3, sides: 6 }), coral, [0, 0, 0]); }); for (let i = 0; i < 4; i++) s.add(cyl(0.05, 0.1, 0.09, 7), '#fff0dc', [k * (0.5 + (i % 2) * 0.16), 1.55 + i * 0.13, 0.3 - i * 0.09], 1, [0.5, 0, -k * 0.9]); });
  all.add(s.mesh(), pool.mesh({ lined: false, shadow: false }));

  // Upper arms sway like wings, webbed with fins.
  const flaps = [-1, 1].map((side) => {
    const w = mirrored(side, () => {
      const f = new Painted(), path = arms[1].map(([x, y, z]) => [x - 0.5, y - 1.0, z + 0.2]);
      limbOf(f, path, 0.36);
      const web = [[0.7, 0.3], [1.2, 0.6], [1.4, 1.05], [1.35, 1.55], [1.0, 1.45], [0.85, 1.75], [0.45, 1.35], [0.1, 0.35], [0, 0]];
      f.add(slab(web, 0.04), out(0, 0, 2.2, '#1c7f8c', '#ff8f7a', '#ffd76a'), [0, 0, -0.12]);
      return f.mesh();
    });
    place(w, [side * 0.5, 1.15, -0.3]); all.add(w); return w;
  });

  const h = new Painted(); skull(h, high(-0.3, 0.5, '#1c7f8c', '#3fc0a8'), under, '#0f4a66', { snout: 0.95 });
  // A beard of little arms.
  const beard = new Painted();
  for (let i = -3; i <= 3; i++) { const x = i * 0.1; beard.add(tube([[x, -0.22, 0.55 - Math.abs(i) * 0.06], [x * 1.6, -0.55, 0.72 - Math.abs(i) * 0.07], [x * 2.2, -0.88 + Math.abs(i) * 0.07, 0.6], [x * 2.9 + (i < 0 ? -0.12 : 0.12), -0.98 + Math.abs(i) * 0.09, 0.8]], taper(0.1, 0.025), { steps: 11, sides: 8 }), down(8, 11, ['#3fc0a8', '#9ff0c8', '#ffd9c0']), [0, 0, 0]); }
  // The hat.
  const felt = high(0.2, 1.1, '#2a1f3a', '#4a2f5a'), brim = [];
  h.add(cyl(0.4, 0.46, 0.4, 16), felt, [0, 0.46, -0.06], 1, [-0.1, 0, 0]).add(dome(0.4, 16), felt, [0, 0.64, -0.08], [1, 0.5, 1]);
  for (const z of [1, -1]) h.add(slab([[0.4, -0.02], [0.92, 0.16], [0.78, 0.46], [0.42, 0.62], [0, 0.78], [-0.42, 0.62], [-0.78, 0.46], [-0.92, 0.16], [-0.4, -0.02], [0, 0]], 0.09), felt, [0, 0.3, z * 0.4 - 0.05], 1, [z * -0.2, 0, 0]);
  h.add(tube([[-0.92, 0.45, 0.36], [-0.45, 0.92, 0.25], [0, 1.08, 0.22], [0.45, 0.92, 0.25], [0.92, 0.45, 0.36]], taper(0.045, 0.045), { steps: 16, sides: 6 }), GOLD, [0, 0, 0]);
  // A dragon's skull on the front, very small and quite friendly.
  h.add(ball(0.13, 12, 9), '#fff6e6', [0, 0.7, 0.4], [1.1, 1, 0.5]).add(ball(0.09, 9, 7), '#fff6e6', [0, 0.58, 0.43], [0.95, 0.8, 0.6]);
  for (const k of [-1, 1]) h.add(ball(0.035, 7, 5), INK, [k * 0.05, 0.7, 0.465]).add(cone(0.04, 0.17, 6), '#fff6e6', [k * 0.12, 0.84, 0.38], 1, [0, 0, -k * 0.5]);
  h.add(feather(1.15, 0.42), out(0.55, 0.6, 1.2, '#e8486f', '#ff8f7a', '#ffe0c0'), [0.5, 0.62, -0.05], 1, [-0.4, 0, -0.75]);
  pairs((k, m) => { const fin = [[0.66, 0.46], [0.44, 0.2], [0.74, 0.1], [0.44, -0.06], [0.56, -0.32], [0, -0.16]].map(([x, y]) => [x * k, y]); h.add(slab([...(k > 0 ? fin.reverse() : fin), [0, 0]], 0.05), out(0, 0, 0.75, '#1c7f8c', '#ff8f7a', '#ffd76a'), [k * 0.3, 0.02, -0.1], 1, [0, k * 0.35, 0]); });
  const head = place(h.mesh(), [0, 3.42, 0.42], [0.1, 0, 0], 1.3), whiskers = beard.mesh(); head.add(whiskers); const eye = stare('#ffcf3d', head, 0.95); all.add(head);
  const tail = new T.Group(); all.add(tail);
  // The ship's wheel.
  const wheel = new T.Group(), r = new Painted(); r.add(ring(0.5, 0.06, TAU, 28), '#a5703f', [0, 0, 0]).add(cyl(0.13, 0.13, 0.12, 12), GOLD, [0, 0, 0], 1, [HALF, 0, 0]); for (let i = 0; i < 8; i++) { const a = i * TAU / 8; r.add(cyl(0.035, 0.035, 0.72, 6), '#c08a4f', [Math.cos(a) * 0.36, Math.sin(a) * 0.36, 0], 1, [0, 0, a + HALF]).add(ball(0.06, 7, 5), '#c08a4f', [Math.cos(a) * 0.74, Math.sin(a) * 0.74, 0]); }
  wheel.add(r.mesh()); all.add(place(wheel, [2.28, 1.72, 0.85], [0, -0.2, 0], 0.95));
  all.add(place(halo(3.2, '#7fe8ee', 0.55), [0, 2.4, -0.9]));
  const gem = heart('#ffcf3d', '#fffbe0', 0.17); all.add(place(gem, [0, 2.3, 0.72], [-0.2, 0, 0]));
  return { all, head, tail, eye, flaps, gem, mouth: [0, 3.2, 1.6], wide: 1.8, fold: 0.12, height: 5, tick: (q) => { turn.rotation.y = -q * 0.7; wheel.rotation.z = Math.sin(q * 0.7) * 1.2; whiskers.rotation.x = Math.sin(q * 1.6) * 0.05; } };
}

const SCULPTS = { grudge: iron, vesper: moth, jinx: jester, brine: kraken };
export const BREATH = { grudge: 'fire', vesper: 'star', jinx: 'gold', brine: 'water' };
export function rivalBody(id) {
  const root = new T.Group(), made = SCULPTS[id]();
  root.add(made.all);
  root.userData = { ...made, epic: true, kind: 'dragon', rival: id };
  return root;
}

// ---------- what she wins: a prize on a stone, with a band of bronze, silver or gold ----------
const PRIZES = {
  grudge: (s) => { s.add(cyl(0.3, 0.27, 0.2, 10), '#9fb0c6', [0, 0.14, 0]).add(ring(0.29, 0.04, TAU, 16), '#c25a24', [0, 0.06, 0], 1, [HALF, 0, 0]); for (let i = 0; i < 6; i++) { const a = i * TAU / 6; s.add(cone(0.1, 0.34, 4), i % 2 ? '#dfe8f2' : '#ff9a2e', [Math.sin(a) * 0.25, 0.38, Math.cos(a) * 0.25], 1, [Math.cos(a) * 0.2, 0, -Math.sin(a) * 0.2]); } },
  vesper: (s) => { s.add(ball(0.09, 9, 7), '#ffeede', [0, 0.36, 0], [1, 2.4, 1]); for (const k of [-1, 1]) { s.add(ball(0.24, 12, 8), '#e8709a', [k * 0.25, 0.48, 0], [1.05, 1, 0.16], [0, 0, k * 0.5]).add(ball(0.17, 10, 7), '#9a4fa8', [k * 0.19, 0.2, 0], [1, 1, 0.16]); for (const z of [-1, 1]) s.add(cyl(0.1, 0.1, 0.02, 14), '#ffd76a', [k * 0.27, 0.5, z * 0.045], 1, [HALF, 0, 0]).add(cyl(0.05, 0.05, 0.02, 10), '#2f1f4a', [k * 0.27, 0.5, z * 0.055], 1, [HALF, 0, 0]); s.add(tube([[0, 0.54, 0], [k * 0.08, 0.76, 0], [k * 0.22, 0.86, 0]], taper(0.02, 0.012), { steps: 5, sides: 5 }), '#ffeede', [0, 0, 0]); } },
  jinx: (s) => { s.add(ring(0.25, 0.06, TAU, 16), '#33205a', [0, 0.08, 0], 1, [HALF, 0, 0]); [['#2fb39a', -1], ['#d92f6f', 1], ['#ffcf3d', 0]].forEach(([c, k]) => { const p = k ? [[k * 0.1, 0.1, 0], [k * 0.32, 0.52, 0], [k * 0.56, 0.34, 0]] : [[0, 0.1, -0.03], [0, 0.55, -0.05], [0, 0.78, 0.12]]; s.add(tube(p, taper(0.18, 0.05), { steps: 8, sides: 9 }), c, [0, 0, 0]).add(ball(0.08, 9, 7), GOLD, [p[2][0], p[2][1] - 0.06, p[2][2] + 0.03]); }); },
  brine: (s) => { s.add(cyl(0.22, 0.25, 0.24, 14), '#4a2f5a', [0, 0.16, 0]); for (const z of [1, -1]) s.add(slab([[0.2, 0], [0.5, 0.1], [0.38, 0.32], [0, 0.48], [-0.38, 0.32], [-0.5, 0.1], [-0.2, 0], [0, 0]], 0.06), '#4a2f5a', [0, 0.05, z * 0.2], 1, [z * -0.2, 0, 0]); s.add(tube([[-0.5, 0.17, 0.2], [0, 0.56, 0.13], [0.5, 0.17, 0.2]], taper(0.03, 0.03), { steps: 9, sides: 5 }), GOLD, [0, 0, 0]).add(ball(0.09, 9, 7), '#fff6e6', [0, 0.3, 0.2], [1, 1, 0.5]).add(feather(0.55, 0.2), '#ff8f7a', [0.24, 0.3, 0], 1, [-0.3, 0, -0.7]); },
};
const BANDS = ['#c8793a', '#dfe6f2', GOLD];
export function trophy(s, id, wins, p) {
  s.at(p, 0, 1, () => {
    s.add(cyl(0.42, 0.52, 0.72, 8), '#9d93a8', [0, 0.36, 0]).add(cyl(0.5, 0.46, 0.14, 8), '#c9bfd6', [0, 0.77, 0]).add(ring(0.465, 0.055, TAU, 20), BANDS[Math.min(wins, 3) - 1], [0, 0.5, 0], 1, [HALF, 0, 0]);
    s.at([0, 0.84, 0], 0.15, 1.15, () => PRIZES[id](s));
  });
}
