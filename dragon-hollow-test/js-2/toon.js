// The cel-shaded look: banded light, dark outlines, and a builder that merges
// many simple shapes into one mesh so phones have very little to draw.
import * as T from '../vendor/three.min.js';

const bands = new T.DataTexture(new Uint8Array([140, 205, 255]), 3, 1, T.RedFormat);
bands.minFilter = bands.magFilter = T.NearestFilter;
bands.needsUpdate = true;

export const toon = new T.MeshToonMaterial({ vertexColors: true, gradientMap: bands });
export const toonWith = (options) => new T.MeshToonMaterial({ gradientMap: bands, ...options });

export const outline = new T.ShaderMaterial({
  side: T.BackSide,
  uniforms: { ink: { value: new T.Color('#4a2f2a') }, width: { value: 0.0032 } },
  vertexShader: `
    attribute vec3 smoothNormal;
    uniform float width;
    void main() {
      vec4 p = modelViewMatrix * vec4(position, 1.0);
      vec3 n = normalize(normalMatrix * smoothNormal);
      p.xyz += n * width * clamp(-p.z, 3.0, 22.0);
      gl_Position = projectionMatrix * p;
    }`,
  fragmentShader: `
    uniform vec3 ink;
    void main() {
      gl_FragColor = vec4(ink, 1.0);
      #include <colorspace_fragment>
    }`,
});

export const ball = (r = 1, w = 18, h = 13) => new T.SphereGeometry(r, w, h);
export const dome = (r = 1, w = 18) => new T.SphereGeometry(r, w, 8, 0, Math.PI * 2, 0, Math.PI / 2);
export const cyl = (a, b, h, n = 16) => new T.CylinderGeometry(a, b, h, n);
export const cone = (r, h, n = 16) => new T.ConeGeometry(r, h, n);
export const ring = (r, t, arc = Math.PI * 2, n = 22) => new T.TorusGeometry(r, t, 7, n, arc);
export const pill = (r, len) => new T.CapsuleGeometry(r, len, 5, 12);

// A box with soft corners.
export function brick(w, h, d, r = 0.08) {
  const k = 2, n = 2 * k + 1;
  const geo = new T.BoxGeometry(w, h, d, n, n, n);
  const p = geo.attributes.position, nor = geo.attributes.normal;
  const half = [w / 2, h / 2, d / 2];
  const v = new T.Vector3(), inner = new T.Vector3();
  const slide = (c, H) => {
    const i = Math.round(((c / H + 1) / 2) * n);
    return i <= k ? -H + (r * i) / k : H - (r * (n - i)) / k;
  };
  for (let i = 0; i < p.count; i++) {
    v.set(slide(p.getX(i), half[0]), slide(p.getY(i), half[1]), slide(p.getZ(i), half[2]));
    inner.set(
      Math.min(half[0] - r, Math.max(r - half[0], v.x)),
      Math.min(half[1] - r, Math.max(r - half[1], v.y)),
      Math.min(half[2] - r, Math.max(r - half[2], v.z)),
    );
    v.sub(inner).normalize();
    nor.setXYZ(i, v.x, v.y, v.z);
    p.setXYZ(i, inner.x + v.x * r, inner.y + v.y * r, inner.z + v.z * r);
  }
  return geo;
}

const matrix = new T.Matrix4(), quat = new T.Quaternion(), euler = new T.Euler();
const vec = (a, fallback) => (a === undefined ? new T.Vector3(fallback, fallback, fallback)
  : typeof a === 'number' ? new T.Vector3(a, a, a) : new T.Vector3(...a));

export class Shape {
  constructor() { this.parts = []; this.stack = []; }

  // Place everything added inside `fill` relative to one spot.
  at(p, ry, s, fill) {
    const m = new T.Matrix4().compose(vec(p, 0), new T.Quaternion().setFromEuler(new T.Euler(0, ry, 0)), vec(s, 1));
    const top = this.stack.at(-1);
    this.stack.push(top ? top.clone().multiply(m) : m);
    fill(this);
    this.stack.pop();
    return this;
  }

  add(geo, color, p = [0, 0, 0], s = 1, r = [0, 0, 0]) {
    matrix.compose(vec(p, 0), quat.setFromEuler(euler.set(...r)), vec(s, 1));
    geo.applyMatrix4(matrix);
    if (this.stack.length) geo.applyMatrix4(this.stack.at(-1));
    this.parts.push([geo, new T.Color(color)]);
    return this;
  }

  geometry() {
    let verts = 0, tris = 0;
    for (const [g] of this.parts) { verts += g.attributes.position.count; tris += g.index.count; }
    const pos = new Float32Array(verts * 3), nor = new Float32Array(verts * 3);
    const smooth = new Float32Array(verts * 3), col = new Float32Array(verts * 3);
    const index = new Uint32Array(tris);
    let v = 0, t = 0;
    for (const [g, c] of this.parts) {
      const p = g.attributes.position.array, n = g.attributes.normal.array, count = g.attributes.position.count;
      pos.set(p, v * 3);
      nor.set(n, v * 3);
      // Corners share one averaged normal, so the outline has no gaps.
      const sums = new Map(), keys = [];
      for (let i = 0; i < count; i++) {
        const key = `${Math.round(p[i * 3] * 500)},${Math.round(p[i * 3 + 1] * 500)},${Math.round(p[i * 3 + 2] * 500)}`;
        keys.push(key);
        const s = sums.get(key) ?? [0, 0, 0];
        s[0] += n[i * 3]; s[1] += n[i * 3 + 1]; s[2] += n[i * 3 + 2];
        sums.set(key, s);
      }
      for (let i = 0; i < count; i++) {
        const s = sums.get(keys[i]), len = Math.hypot(...s) || 1, o = (v + i) * 3;
        smooth[o] = s[0] / len; smooth[o + 1] = s[1] / len; smooth[o + 2] = s[2] / len;
        col[o] = c.r; col[o + 1] = c.g; col[o + 2] = c.b;
      }
      const ix = g.index.array;
      for (let i = 0; i < ix.length; i++) index[t + i] = ix[i] + v;
      v += count; t += ix.length;
      g.dispose();
    }
    const out = new T.BufferGeometry();
    out.setAttribute('position', new T.BufferAttribute(pos, 3));
    out.setAttribute('normal', new T.BufferAttribute(nor, 3));
    out.setAttribute('smoothNormal', new T.BufferAttribute(smooth, 3));
    out.setAttribute('color', new T.BufferAttribute(col, 3));
    out.setIndex(new T.BufferAttribute(index, 1));
    return out;
  }

  mesh({ lined = true, shadow = true } = {}) {
    const geo = this.geometry();
    const body = new T.Mesh(geo, toon);
    body.castShadow = shadow;
    body.receiveShadow = true;
    if (lined) body.add(new T.Mesh(geo, outline));
    return body;
  }
}
