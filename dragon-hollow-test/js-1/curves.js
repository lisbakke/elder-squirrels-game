// Smooth lines and tapering tubes, for necks, tails and horns.
import * as T from '../vendor/three.min.js';

// A smooth line through the points, and a tapering tube around it: necks, tails and horns.
export function along(points, k) {
  const n = points.length - 1, at = Math.min(n - 1, Math.floor(k * n)), t = k * n - at, P = (i) => points[Math.max(0, Math.min(n, i))];
  const [a, b, c, d] = [P(at - 1), P(at), P(at + 1), P(at + 2)];
  return new T.Vector3(...[0, 1, 2].map((i) => 0.5 * (2 * b[i] + (c[i] - a[i]) * t + (2 * a[i] - 5 * b[i] + 4 * c[i] - d[i]) * t * t + (3 * b[i] - a[i] - 3 * c[i] + d[i]) * t ** 3)));
}
export function tube(points, radius, { steps = 14, sides = 10 } = {}) {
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
export const taper = (a, b) => (k) => a + (b - a) * k;
