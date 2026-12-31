// The village: scenery, characters, tap-to-walk and the calm follow camera.
import * as T from '../vendor/three.min.js';
import { Shape, ball, brick, toonWith } from './toon.js';
import * as M from './models.js';
import { rng, clamp } from './util.js';

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

const SEASONS = {
  spring: { grass: '#a9d66b', patch: '#bfe383', path: '#f1dcae', leaves: [['#8fce5f', '#aede7c'], ['#f7a8bf', '#ffc6d6']], pines: ['#5fa66b', '#74b87c'], drift: '#ffc6d6', hills: ['#9ccf74', '#86c07c'] },
  summer: { grass: '#92cf5c', patch: '#a9dc72', path: '#f3dba6', leaves: [['#5fb04e', '#7cc65f'], ['#76bf50', '#93d36c']], pines: ['#459463', '#5aa874'], drift: null, hills: ['#84c468', '#6fb374'] },
  autumn: { grass: '#c3c763', patch: '#d3d47d', path: '#f0d6a2', leaves: [['#e98a3a', '#f4ab52'], ['#d9603f', '#ec8353'], ['#e8bf45', '#f5d566']], pines: ['#5d9560', '#74a86e'], drift: '#ec8353', hills: ['#d0b45e', '#c79a58'] },
  winter: { grass: '#c3dbe6', patch: '#d8eaf1', path: '#e9d2a8', leaves: [['#e4f0f5', '#c2dce8'], ['#8fc0a2', '#e4f0f5']], pines: ['#4f9478', '#e4f0f5'], drift: '#ffffff', hills: ['#cfe2ea', '#b9d3df'] },
};
export function season(d = new Date()) {
  return ['winter', 'winter', 'spring', 'spring', 'spring', 'summer', 'summer', 'summer', 'autumn', 'autumn', 'autumn', 'winter'][d.getMonth()];
}

function skyFor(hour) {
  if (hour < 5 || hour >= 20) return { sky: '#7f8fc4', sun: '#c9d4ff', power: 2.0, fill: '#aab4e6', fillPower: 1.9 };
  if (hour < 9) return { sky: '#ffdcb8', sun: '#ffe2b8', power: 2.7, fill: '#ffeadb', fillPower: 1.6 };
  if (hour >= 17) return { sky: '#ffc3a0', sun: '#ffcf96', power: 2.6, fill: '#ffdccd', fillPower: 1.6 };
  return { sky: '#aee3f2', sun: '#fff4dc', power: 2.8, fill: '#eaf6ff', fillPower: 1.6 };
}

const HOSTS = {
  hazel: { name: 'Hazel', at: [-6.7, 0.4], face: 0.35 },
  yuzu: { name: 'Yuzu', at: [5.6, -2.6], face: -0.45 },
  walnut: { name: 'Walnut', at: [6.2, 3.4], face: -0.35 },
  biscuit: { name: 'Biscuit', at: [-4.3, -4.7], y: 1.06, face: 0.3 },
  maple: { name: 'Maple', at: [-1.9, 10.1], face: 0.45 },
  bramble: { name: 'Bramble', at: [3.1, -1.4], face: -0.3 },
  luna: { name: 'Luna', at: [-2.9, -0.5], face: 0.3 },
  truffle: { name: 'Truffle', at: [-6.9, 6.5], face: 0.4 },
  scout: { name: 'Scout', at: [3.7, 10.3], face: -0.35 },
  sage: { name: 'Sage', at: [-5.2, 10.2], face: 0.35 },
};
const EXTRAS = {
  mochi: { name: 'Mochi', at: [6.7, -7.6], y: -0.42, face: 0.3 },
  clover: { name: 'Clover', at: [8.9, -6.6], y: -0.42, face: -0.5 },
  dumpling: { name: 'Dumpling', at: [8.45, 2.2], y: 2.5, face: -0.3 },
};
const SIZE = 15, CELL = 0.5, N = (SIZE * 2) / CELL;

export class World {
  constructor(canvas, { flowers, landmarkCount }) {
    this.canvas = canvas;
    const renderer = this.renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'default' });
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFShadowMap;
    this.ratio = Math.min(devicePixelRatio || 1, 2);
    this.scene = new T.Scene();
    this.camera = new T.PerspectiveCamera(38, 1, 0.5, 120);
    this.look = new T.Vector3(0, 0, 4);
    this.dist = 1;
    this.zoom = 1; // how far out the view is when nobody is being looked at
    this.thumb = 58;
    this.sink = 1;
    this.focusOn = null;
    this.blocks = [];
    this.people = {};
    this.labels = {};
    this.spinners = [];
    this.floaters = [];
    this.paused = false;
    this.time = 0;
    this.palette = SEASONS[season()];
    this.buildLight();
    this.buildGround();
    this.buildScenery();
    this.buildPeople();
    this.landmarks = 0;
    for (let i = 0; i < landmarkCount; i++) this.addLandmark(false);
    this.setFlowers(flowers);
    this.buildDrift();
    this.resize();
    addEventListener('resize', () => this.resize());
    this.listen();
    this.moveCamera(0, true);
    this.last = performance.now();
    this.slow = 0;
    requestAnimationFrame((t) => this.frame(t));
  }

  buildLight() {
    const s = skyFor(new Date().getHours());
    this.scene.background = new T.Color(s.sky);
    this.scene.fog = new T.Fog(s.sky, 30, 75);
    this.fill = new T.HemisphereLight(s.fill, '#d8c8a8', s.fillPower);
    const sun = this.sun = new T.DirectionalLight(s.sun, s.power);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1536, 1536);
    Object.assign(sun.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, near: 1, far: 50 });
    sun.shadow.bias = -0.0008;
    sun.shadow.normalBias = 0.05;
    this.scene.add(this.fill, sun, sun.target);
  }

  buildGround() {
    const px = 1536, span = 40, k = px / span;
    const c = document.createElement('canvas');
    c.width = c.height = px;
    const g = c.getContext('2d');
    const P = this.palette, X = (v) => (v + span / 2) * k;
    g.fillStyle = P.grass;
    g.fillRect(0, 0, px, px);
    const r = rng('meadow');
    g.fillStyle = P.patch;
    for (let i = 0; i < 60; i++) {
      g.beginPath();
      g.ellipse(r() * px, r() * px, k * r.range(0.6, 2), k * r.range(0.3, 0.9), 0, 0, 7);
      g.fill();
    }
    const trails = [
      [[0, 2.2], [-3, 1.8], [-6.6, 1.6], [-8.4, 0]], [[0, 2.2], [3.4, 0.6], [5.6, -1.6], [6.6, -4]],
      [[0, 2.2], [3, 3.6], [6.2, 4.6], [8, 4.2]], [[0, 2.2], [0.3, 5.5], [-0.4, 8.6], [0, 10.8]],
      [[-3, 1.8], [-4, -1], [-4.4, -3.4], [-5, -7.6]], [[-6.6, 1.6], [-7, 4], [-8.6, 6.2]], [[-0.2, 8.6], [4.6, 8.4], [9.2, 7]],
    ];
    for (const [color, w] of [['#cfae7a', 1.75], [P.path, 1.5]]) {
      g.strokeStyle = g.fillStyle = color;
      g.lineCap = g.lineJoin = 'round';
      g.lineWidth = w * k;
      for (const t of trails) {
        g.beginPath();
        g.moveTo(X(t[0][0]), X(t[0][1]));
        for (let i = 1; i < t.length - 1; i++) g.quadraticCurveTo(X(t[i][0]), X(t[i][1]), X((t[i][0] + t[i + 1][0]) / 2), X((t[i][1] + t[i + 1][1]) / 2));
        g.lineTo(X(t.at(-1)[0]), X(t.at(-1)[1]));
        g.stroke();
      }
      g.beginPath();
      g.ellipse(X(0), X(1.9), k * (w + 1.75), k * (w + 1.1), 0, 0, 7);
      g.fill();
    }
    g.fillStyle = 'rgba(150,115,70,.28)';
    for (let i = 0; i < 26; i++) {
      const a = r() * 7, q = r();
      g.beginPath();
      g.ellipse(X(Math.cos(a) * 2.9 * q), X(1.9 + Math.sin(a) * 2.2 * q), k * 0.2, k * 0.12, r() * 3, 0, 7);
      g.fill();
    }
    const pixels = g.getImageData(0, 0, px, px).data;
    this.onPath = (x, z) => {
      const i = (Math.round(X(z)) * px + Math.round(X(x))) * 4, color = (pixels[i] << 16) | (pixels[i + 1] << 8) | pixels[i + 2];
      return color !== parseInt(P.grass.slice(1), 16) && color !== parseInt(P.patch.slice(1), 16);
    };
    const map = new T.CanvasTexture(c);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = 4;
    const near = new T.Mesh(new T.PlaneGeometry(span, span), toonWith({ map }));
    const far = new T.Mesh(new T.CircleGeometry(90, 40), toonWith({ color: P.grass }));
    near.rotation.x = far.rotation.x = -Math.PI / 2;
    far.position.y = -0.03;
    near.receiveShadow = true;
    this.scene.add(near, far);
  }

  buildScenery() {
    const P = this.palette, r = rng('village'), s = new Shape();
    const winter = P === SEASONS.winter;
    const block = (x, z, rad) => this.blocks.push([x, z, rad]);
    const leaves = (i) => P.leaves[i % P.leaves.length];
    M.oak(s, [0, 0, -3], leaves(0)); block(0, -3, 1.9);
    M.acornHouse(s, [-9.4, 0, -2.6], 0.5, { wall: '#ecc083', roof: '#a5613a', door: '#9b6bb8' }); block(-9.4, -2.6, 2);
    M.acornHouse(s, [-10.6, 0, -8.6], 0.6, { wall: '#f2d3a0', roof: '#c4553d', door: '#3f9fb5' }); block(-10.6, -8.6, 2);
    M.acornHouse(s, [11.6, 0, 3.4], -0.7, { wall: '#ecc083', roof: '#5f8a6a', door: '#d9553f' }); block(11.6, 3.4, 2);
    M.hotSpring(s, [7.8, 0, -7.2], 3); block(7.8, -7.2, 3.5);
    M.bookStall(s, [8.3, 0, 2], -0.35); block(8.3, 2, 1.4);
    M.flowerTable(s, [0, 0, 10.4]); block(0, 10.4, 1.3);
    M.cart(s, [-4.3, 0, -4.7], 0.3); block(-4.3, -4.7, 1.3);
    this.scene.add(s.mesh());

    const t = new Shape();
    const near = [[-3.2, -8.4], [2.6, -8.9], [-7.4, -6.4], [11.9, -1.8], [-12.2, 0.4], [-12.4, 6.6], [12.6, -4.4], [0, -11.6], [-8, -12]];
    near.forEach(([x, z], i) => {
      M.tree(t, [x, 0, z], 0.8 + (i % 3) * 0.13, leaves(i));
      block(x, z, 0.5);
    });
    for (let i = 0; i < 44; i++) {
      const a = (i / 44) * Math.PI * 2, rad = r.range(15.2, 19);
      const x = Math.cos(a) * rad, z = Math.sin(a) * rad;
      if (z > 6) { // keep the view open on the camera's side
        t.add(ball(0.7, 10, 8), leaves(i)[i % 2], [x, 0.2, z], [1.3, 0.8, 1]);
      } else if (i % 3 === 0) M.pine(t, [x, 0, z], r.range(1.1, 1.5), P.pines, winter ? '#ffffff' : null);
      else M.tree(t, [x, 0, z], r.range(1, 1.4), leaves(i));
    }
    for (let i = 0; i < 16; i++) {
      const x = r.range(-14, 14), z = r.range(-13, 13);
      if (!this.isFree(x, z, 1.1) || this.onPath(x, z)) continue;
      t.add(ball(0.3, 9, 7), '#b9b0aa', [x, 0.05, z], [1.2, 0.7, 1]);
    }
    this.scene.add(t.mesh());

    const h = new Shape();
    for (let i = 0; i < 13; i++) {
      const a = Math.PI + (i / 12) * Math.PI, rad = 34 + (i % 3) * 5;
      h.add(ball(9, 20, 12), P.hills[i % 2], [Math.cos(a) * rad, -3, Math.sin(a) * rad * 0.95], [1.3, 0.85 + (i % 3) * 0.15, 1]);
    }
    this.scene.add(h.mesh({ shadow: false }));

    const pile = P.leaves.length > 2 ? '#e8bf45' : '#e0a94a';
    const garden = new Shape();
    [[-5.4, 3.4], [-6.6, 4.3], [-7.9, 3.5], [-6.5, 2.8], [-5.3, 4.9]].forEach(([x, z]) => { M.leafPile(garden, [x, 0, z], pile); block(x, z, 0.35); });
    this.scene.add(garden.mesh());

    this.water = new T.Mesh(new T.CircleGeometry(2.9, 36), M.waterMaterial());
    this.water.rotation.x = -Math.PI / 2;
    this.water.position.set(7.8, 0.2, -7.2);
    this.water.receiveShadow = true;
    this.scene.add(this.water);
    const puff = new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.35, depthWrite: false });
    this.steam = Array.from({ length: 9 }, (_, i) => {
      const m = new T.Mesh(ball(0.4, 10, 8), puff);
      m.userData = { x: 7.8 + r.range(-2, 2), z: -7.2 + r.range(-1.8, 1.8), t: i / 9 };
      this.scene.add(m);
      return m;
    });
  }

  buildPeople() {
    const put = (id, spec, host) => {
      const g = M.cast[id]();
      g.position.set(spec.at[0], spec.y ?? 0, spec.at[1]);
      g.rotation.y = spec.face;
      this.scene.add(g);
      this.people[id] = { id, group: g, name: spec.name, host, phase: this.blocks.length * 1.7, face: spec.face, hop: 0 };
      if (host && !spec.y) this.blocks.push([spec.at[0], spec.at[1], 0.75]);
    };
    for (const [id, spec] of Object.entries(HOSTS)) put(id, spec, true);
    for (const [id, spec] of Object.entries(EXTRAS)) put(id, spec, false);
    this.player = M.cast.player();
    this.player.position.set(0, 0, 3.4);
    this.player.scale.setScalar(0.85);
    this.scene.add(this.player);
    this.path = [];
  }

  addLandmark(animate = true) {
    const spec = M.landmarks[this.landmarks];
    if (!spec) return null;
    this.landmarks++;
    const s = new Shape();
    spec.build(s);
    const mesh = s.mesh();
    mesh.position.set(spec.at[0], 0, spec.at[1]);
    if (spec.spin) {
      const sails = M.windmillSails();
      sails.position.set(0, 2.9, 1.15);
      sails.rotation.x = -0.12;
      mesh.add(sails);
      this.spinners.push(sails);
    }
    if (spec.float) this.floaters.push(mesh);
    if (spec.cat) {
      const cat = M.cast[spec.cat]();
      cat.position.set(0, 0.55, 0);
      cat.rotation.y = 0.3;
      cat.scale.setScalar(0.8);
      mesh.add(cat);
      this.people[spec.cat] = { id: spec.cat, group: cat, name: 'Gravy', host: false, phase: 2, face: 0.3, hop: 0 };
    }
    this.blocks.push(...spec.blocks);
    this.grid = null;
    this.nudgePlayer();
    if (animate) { mesh.scale.setScalar(0.01); this.growing = { mesh, t: 0 }; }
    this.scene.add(mesh);
    return { ...spec, position: new T.Vector3(spec.at[0], 0, spec.at[1]) };
  }

  // If something just grew where the player stands, step aside.
  nudgePlayer() {
    if (!this.player || this.isFree(this.player.position.x, this.player.position.z)) return;
    const [x, z] = this.nearestFree(this.player.position.x, this.player.position.z);
    this.player.position.set(x, 0, z);
    this.path = [];
  }

  flowerSpot(i) {
    const r = rng('flowers' + i);
    for (let k = 0; k < 60; k++) {
      const a = r() * Math.PI * 2, d = 3.8 + r() * 8.5;
      const x = Math.cos(a) * d, z = Math.sin(a) * d * 0.95 + 0.5;
      if (this.isFree(x, z, 0.7) && !this.onPath(x, z)) return [x, z];
    }
    return [2.6, 5];
  }

  // One patch per finished puzzle. After a while the meadow is simply full.
  setFlowers(count) {
    if (this.flowers) { this.scene.remove(this.flowers); this.flowers.geometry.dispose(); }
    const colors = ['#ff8fab', '#ffd75e', '#ffffff', '#b58be0', '#ff9d5c', '#7fb8f0'];
    const s = new Shape();
    let spot = null;
    const from = Math.max(0, count - 70);
    for (let i = from; i < count; i++) {
      spot = this.flowerSpot(i);
      const r = rng('petals' + i);
      for (let k = 0; k < 5; k++) M.flower(s, [spot[0] + r.range(-0.55, 0.55), 0, spot[1] + r.range(-0.45, 0.45)], colors[(i + (k > 3 ? 1 : 0)) % 6], r.range(0.8, 1.2));
    }
    this.flowers = s.parts.length ? s.mesh() : null;
    if (this.flowers) this.scene.add(this.flowers);
    return spot && new T.Vector3(spot[0], 0, spot[1]);
  }

  buildDrift() {
    if (!this.palette.drift || calm) return;
    const n = 70, r = rng('drift');
    this.drift = new T.InstancedMesh(new T.SphereGeometry(0.07, 6, 5), new T.MeshBasicMaterial({ color: this.palette.drift }), n);
    this.drift.frustumCulled = false;
    this.driftAt = Array.from({ length: n }, () => [r.range(-10, 10), r() * 9, r.range(-10, 9), r() * 7]);
    this.scene.add(this.drift);
  }

  // ---------- walking ----------

  isFree(x, z, pad = 0.42) {
    if (Math.hypot(x, z) > 14) return false;
    return this.blocks.every(([bx, bz, r]) => Math.hypot(x - bx, z - bz) > r + pad);
  }

  buildGrid() {
    this.grid = new Uint8Array(N * N);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      this.grid[j * N + i] = this.isFree(-SIZE + (i + 0.5) * CELL, -SIZE + (j + 0.5) * CELL) ? 1 : 0;
    }
  }

  cellAt(x, z) {
    return [clamp(Math.floor((x + SIZE) / CELL), 0, N - 1), clamp(Math.floor((z + SIZE) / CELL), 0, N - 1)];
  }

  nearestFree(x, z) {
    if (!this.grid) this.buildGrid();
    let best = null, bestD = 1e9;
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      if (!this.grid[j * N + i]) continue;
      const cx = -SIZE + (i + 0.5) * CELL, cz = -SIZE + (j + 0.5) * CELL, d = (cx - x) ** 2 + (cz - z) ** 2;
      if (d < bestD) { bestD = d; best = [cx, cz]; }
    }
    return best;
  }

  clearLine(a, b) {
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(d / 0.2);
    for (let i = 0; i <= n; i++) if (!this.isFree(a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n, 0.36)) return false;
    return true;
  }

  walkTo(x, z, then = null) {
    if (!this.grid) this.buildGrid();
    const from = [this.player.position.x, this.player.position.z];
    const goal = this.isFree(x, z) ? [x, z] : this.nearestFree(x, z);
    const start = this.cellAt(...this.nearestFree(...from)), end = this.cellAt(...this.nearestFree(...goal));
    const S = start[1] * N + start[0], E = end[1] * N + end[0];
    // Breadth-first with diagonals is plenty for a village this small.
    const came = new Int32Array(N * N).fill(-1), cost = new Float32Array(N * N).fill(1e9);
    const open = [[0, S]];
    cost[S] = 0; came[S] = S;
    while (open.length) {
      let k = 0;
      for (let i = 1; i < open.length; i++) if (open[i][0] < open[k][0]) k = i;
      const [, c] = open.splice(k, 1)[0];
      if (c === E) break;
      const ci = c % N, cj = (c - ci) / N;
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
        const i = ci + di, j = cj + dj, n = j * N + i;
        if ((!di && !dj) || i < 0 || j < 0 || i >= N || j >= N || !this.grid[n]) continue;
        const g = cost[c] + (di && dj ? 1.414 : 1);
        if (g >= cost[n]) continue;
        cost[n] = g; came[n] = c;
        open.push([g + Math.hypot(end[0] - i, end[1] - j), n]);
      }
    }
    let route = [];
    if (came[E] !== -1) {
      for (let c = E; c !== S; c = came[c]) route.unshift([-SIZE + ((c % N) + 0.5) * CELL, -SIZE + (Math.floor(c / N) + 0.5) * CELL]);
    }
    if (route.length) route[route.length - 1] = goal; else route = [goal];
    const path = [];
    let here = from;
    for (let i = 0; i < route.length;) {
      let j = route.length - 1;
      while (j > i && !this.clearLine(here, route[j])) j--;
      path.push(route[j]);
      here = route[j];
      i = j + 1;
    }
    this.path = path;
    this.arrive = then;
  }

  visit(id, then) {
    const p = this.people[id].group.getWorldPosition(new T.Vector3());
    const me = this.player.position;
    // Stop on the near side, so nobody blocks anybody's face.
    const spot = this.nearestFree(p.x + clamp(me.x - p.x, -1.2, 1.2), p.z + 1.7);
    this.walkTo(spot[0], spot[1], () => { this.facing = p; then?.(); });
  }

  focus(point, zoom = 0.62) { this.focusOn = point ? { point: point.clone(), zoom } : null; }
  focusHost(id) {
    const p = this.people[id].group.getWorldPosition(new T.Vector3());
    const lift = Math.max(0, p.y - 1.1) * 1.3; // someone up on a roof needs the camera to look higher
    p.lerp(this.player.position, 0.35).setY(0.6).z -= lift;
    this.focus(p, 0.66);
  }

  // ---------- input ----------

  listen() {
    let down = null;
    this.canvas.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; });
    this.canvas.addEventListener('pointerup', (e) => {
      if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 40) return;
      down = null;
      this.tap(e.clientX, e.clientY);
    });
  }

  screenOf(v) {
    const p = v.clone().project(this.camera);
    return { x: (p.x + 1) * 0.5 * this.w, y: (1 - p.y) * 0.5 * this.h, shown: p.z < 1 && Math.abs(p.x) < 1.15 && Math.abs(p.y) < 1.15 };
  }

  tap(x, y) {
    if (this.focusOn || this.paused) return;
    // Generous targets: anyone within a thumb's width counts.
    let best = null, bestD = this.thumb;
    for (const who of Object.values(this.people)) {
      const p = who.group.getWorldPosition(new T.Vector3());
      p.y += 0.7;
      const s = this.screenOf(p);
      p.y += who.group.userData.height - 0.35;
      const name = this.screenOf(p), d = Math.min(Math.hypot(s.x - x, s.y - y), Math.hypot(name.x - x, name.y - 14 - y) + 20);
      if (s.shown && d < bestD) { best = who; bestD = d; }
    }
    if (best) { this.onPerson?.(best); return; }
    const ray = new T.Raycaster();
    ray.setFromCamera(new T.Vector2((x / this.w) * 2 - 1, 1 - (y / this.h) * 2), this.camera);
    const hit = ray.ray.intersectPlane(new T.Plane(new T.Vector3(0, 1, 0), 0), new T.Vector3());
    if (!hit) return;
    const far = Math.hypot(hit.x, hit.z);
    if (far > 13.8) hit.multiplyScalar(13.8 / far);
    this.walkTo(hit.x, hit.z);
    this.onGround?.(x, y);
  }

  // ---------- drawing ----------

  resize() {
    this.w = innerWidth || 390; this.h = innerHeight || 660;
    this.renderer.setPixelRatio(this.ratio);
    this.renderer.setSize(this.w, this.h, false);
    this.camera.aspect = this.w / this.h;
    this.camera.updateProjectionMatrix();
    this.reach = this.camera.aspect < 0.8 ? 1.5 : 1.1;
  }

  frame(now) {
    requestAnimationFrame((t) => this.frame(t));
    const raw = (now - this.last) / 1000;
    this.last = now;
    if (this.paused) return;
    const dt = Math.min(raw, 0.05);
    this.time += dt;
    this.watchSpeed(raw);
    this.step(dt);
    this.renderer.render(this.scene, this.camera);
    this.onFrame?.();
  }

  // On a slower phone, trade a little sharpness for smooth movement.
  watchSpeed(raw) {
    if (raw > 0.2) return;
    this.slow = this.slow * 0.97 + raw * 0.03;
    if (this.time > 4 && this.slow > 0.034 && this.ratio > 1.01) {
      this.ratio = Math.max(1, this.ratio - 0.35);
      this.slow = 0.016;
      this.time = 0;
      this.resize();
    }
  }

  step(dt) {
    const t = this.time, me = this.player.position;
    let moving = false;
    if (this.path.length) {
      const [x, z] = this.path[0], dx = x - me.x, dz = z - me.z, d = Math.hypot(dx, dz), go = 3.7 * dt;
      moving = true;
      this.facing = null;
      this.turn(this.player, Math.atan2(dx, dz), dt * 9);
      if (d <= go) {
        me.x = x; me.z = z;
        this.path.shift();
        if (!this.path.length) { const f = this.arrive; this.arrive = null; f?.(); }
      } else { me.x += (dx / d) * go; me.z += (dz / d) * go; }
    } else if (this.facing) this.turn(this.player, Math.atan2(this.facing.x - me.x, this.facing.z - me.z), dt * 7);
    // A footfall each time the hop comes down.
    const stride = Math.floor((t * 10) / Math.PI);
    if (moving && stride !== this.stride) this.onStep?.(this.palette === SEASONS.winter, Math.hypot(me.x - 7.8, me.z + 7.2));
    this.stride = stride;
    me.y = moving && !calm ? Math.abs(Math.sin(t * 10)) * 0.16 : me.y * 0.8;
    this.player.userData.tail.rotation.x = Math.sin(t * (moving ? 10 : 2)) * 0.09;
    this.player.userData.eye.scale.y = t % 4.1 < 0.12 ? 0.1 : 1;

    for (const who of Object.values(this.people)) {
      const { head, tail, eye, kind } = who.group.userData, p = t + who.phase;
      head.rotation.z = Math.sin(p * 0.9) * 0.05;
      if (kind === 'tomcat') who.group.scale.y = who.group.scale.x * (1 + Math.sin(p * 1.6) * 0.025);
      if (tail) tail.rotation.x = Math.sin(p * 1.7) * 0.07;
      if (eye) eye.scale.y = (p % 4.7) < 0.12 ? 0.1 : 1;
      if (who.host && kind !== 'tomcat') {
        const pos = who.group.position, near = Math.hypot(me.x - pos.x, me.z - pos.z) < 4.5;
        this.turn(who.group, near ? Math.atan2(me.x - pos.x, me.z - pos.z) : who.face, dt * 3);
      }
      if (who.hop > 0) { who.hop = Math.max(0, who.hop - dt * 1.6); head.position.y += Math.sin(who.hop * Math.PI * 4) * 0.006; }
    }
    for (const s of this.spinners) s.rotation.z = t * 0.5;
    for (const f of this.floaters) f.position.y = 0.5 + Math.sin(t * 0.7) * 0.25;
    for (const s of this.steam) {
      const k = (t * 0.12 + s.userData.t) % 1;
      s.position.set(s.userData.x + Math.sin(t + k * 6) * 0.2, 0.4 + k * 2.6, s.userData.z);
      s.scale.setScalar(Math.sin(k * Math.PI) * (0.7 + k));
    }
    if (this.growing) {
      const g = this.growing;
      g.t = Math.min(1, g.t + dt * 0.9);
      const e = 1 - (1 - g.t) ** 3;
      g.mesh.scale.setScalar(e * (1 + Math.sin(g.t * Math.PI) * 0.12));
      if (g.t === 1) { g.mesh.scale.setScalar(1); this.growing = null; }
    }
    if (this.drift) {
      const m = new T.Matrix4();
      this.driftAt.forEach((d, i) => {
        d[1] -= dt * 0.55;
        if (d[1] < 0) d[1] = 9;
        m.setPosition(this.look.x + d[0] + Math.sin(t * 0.6 + d[3]) * 0.6, d[1], this.look.z + d[2]);
        this.drift.setMatrixAt(i, m);
      });
      this.drift.instanceMatrix.needsUpdate = true;
    }
    this.moveCamera(dt);
  }

  turn(obj, to, k) {
    let d = (to - obj.rotation.y) % (Math.PI * 2);
    if (d > Math.PI) d -= Math.PI * 2;
    if (d < -Math.PI) d += Math.PI * 2;
    obj.rotation.y += d * Math.min(1, k);
  }

  // Always the same angle; it only glides, never spins.
  moveCamera(dt, snap = false) {
    const aim = this.focusOn?.point ?? this.player.position;
    const k = snap ? 1 : 1 - Math.exp(-dt * 2.4);
    this.look.x += (aim.x - this.look.x) * k;
    this.look.z += (aim.z - this.look.z) * k;
    this.dist += ((this.focusOn?.zoom ?? this.zoom) - this.dist) * k;
    const d = this.dist * this.reach;
    this.camera.position.set(this.look.x, 9.2 * d, this.look.z + 12.4 * d);
    // On a phone the speech card fills the lower half, so aim below the subject.
    const drop = this.focusOn && !this.focusOn.open && this.camera.aspect < 1 ? 4.6 : 1;
    this.sink += (drop - this.sink) * k;
    this.camera.lookAt(this.look.x, 0.9, this.look.z + this.sink * d);
    this.sun.position.set(this.look.x - 7, 17, this.look.z + 9);
    this.sun.target.position.set(this.look.x, 0, this.look.z);
  }

  // ---------- pictures ----------

  // Draw any scene into its own 2D canvas, then put the main view back.
  shoot(scene, camera, w, h) {
    this.renderer.setPixelRatio(1);
    this.renderer.setSize(w, h, false);
    this.renderer.setClearColor(0, 0);
    this.renderer.render(scene, camera);
    const out = document.createElement('canvas');
    out.width = w; out.height = h;
    out.getContext('2d').drawImage(this.canvas, 0, 0);
    this.resize();
    this.renderer.render(this.scene, this.camera);
    return out;
  }

  // Little cut-out portraits for cards, buttons and speech bubbles.
  portraits() {
    const scene = new T.Scene();
    scene.add(new T.HemisphereLight('#f4f8ff', '#e0ccb0', 1.7));
    const sun = new T.DirectionalLight('#fff4dc', 2.8);
    sun.position.set(-3, 5, 6);
    scene.add(sun);
    const cam = new T.PerspectiveCamera(22, 1, 0.5, 60);
    const prop = (build) => () => { const s = new Shape(); build(s); return s.mesh(); };
    const leaf = this.palette.leaves[0];
    const list = {
      ...M.cast,
      capy: () => M.capybara(),
      capyTowel: () => M.capybara({ towel: true }),
      capyFlower: () => M.capybara({ flower: true }),
      capySleepy: () => M.capybara({ orange: true, sleepy: true }),
      biscuitAwake: () => M.tomcat({ awake: true }),
      gravyAwake: () => M.tomcat({ fur: '#8d95a3', stripe: '#68707f', light: '#f4f4f4', awake: true }),
      dumplingAwake: () => M.tomcat({ fur: '#454250', stripe: null, light: '#ffffff', awake: true, iris: '#ffd75e' }),
      acorn: prop((s) => M.acorn(s, [0, 0, 0], 1.6)),
      goldAcorn: prop((s) => M.acorn(s, [0, 0, 0], 1.6, true)),
      house: prop((s) => M.acornHouse(s, [0, 0, 0], 0.4, { wall: '#ecc083', roof: '#a5613a', door: '#9b6bb8' })),
      tree: prop((s) => M.tree(s, [0, 0, 0], 1, ['#5fb04e', '#7cc65f'])),
      pine: prop((s) => M.pine(s, [0, 0, 0], 1, ['#459463', '#5aa874'])),
      flower: prop((s) => M.flower(s, [0, 0, 0], '#ff8fab', 2.4)),
      blueFlower: prop((s) => M.flower(s, [0, 0, 0], '#7fb8f0', 2.4)),
      mushroom: prop((s) => s.at([0, 0, 0], 0, 1.4, () => M.landmarks[10].build(s))),
      leaves: prop((s) => M.leafPile(s, [0, 0, 0], leaf === '#ffffff' ? '#e0a94a' : '#e8bf45')),
      books: prop((s) => M.bookStall(s, [0, 0, 0], 0.3)),
      balloon: prop((s) => M.landmarks[11].build(s)),
    };
    const out = {};
    for (const [name, make] of Object.entries(list)) {
      const g = make();
      scene.add(g);
      const box = bounds(g);
      const mid = box.min.clone().add(box.max).multiplyScalar(0.5);
      const r = box.max.clone().sub(box.min).length() / 2;
      const a = 0.42, d = (r * 0.74) / Math.sin((11 * Math.PI) / 180);
      cam.position.set(mid.x + Math.sin(a) * d * 0.95, mid.y + d * 0.24, mid.z + Math.cos(a) * d * 0.95);
      cam.lookAt(mid);
      out[name] = trimmed(this.shoot(scene, cam, 320, 320));
      scene.remove(g);
    }
    return out;
  }
}

// Crop to the drawing itself, so small cards show it as large as they can.
function trimmed(canvas) {
  const { width: w, height: h } = canvas, px = canvas.getContext('2d').getImageData(0, 0, w, h).data;
  let x0 = w, y0 = h, x1 = 0, y1 = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (px[(y * w + x) * 4 + 3] > 20) {
    x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
  }
  const size = Math.max(x1 - x0, y1 - y0) + 6, out = document.createElement('canvas');
  out.width = out.height = 224;
  out.getContext('2d').drawImage(canvas, (x0 + x1 - size) / 2, (y0 + y1 - size) / 2, size, size, 0, 0, 224, 224);
  return out.toDataURL();
}

function bounds(group) {
  const min = new T.Vector3(1e9, 1e9, 1e9), max = new T.Vector3(-1e9, -1e9, -1e9), v = new T.Vector3();
  group.updateMatrixWorld(true);
  group.traverse((o) => {
    if (!o.geometry) return;
    const p = o.geometry.attributes.position;
    for (let i = 0; i < p.count; i += 3) { v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld); min.min(v); max.max(v); }
  });
  return { min, max };
}
