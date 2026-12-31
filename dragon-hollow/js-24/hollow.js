// Dragon Hollow: the village engine from Elder Squirrels, with its own scenery and people.
import * as T from '../vendor/three.min.js';
import { Shape, ball } from './toon.js';
import { World } from './world.js';
import * as M from './models.js';
import * as D from './dragon.js';
import { baby, grownMount, drift, swarm } from './epic.js';
import { rivalBody, trophy, BREATH } from './rivals.js';
import { hideLight } from './legends.js';
import { BABIES } from './roster.js';
import { PLACES } from './places.js';
import { looks, keepers } from './places-look.js';
import { rng } from './util.js';

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const LAND = { grass: '#8ccf7a', patch: '#a3dc8c', path: '#f1d9b0', leaves: [['#4fae7c', '#6cc48d'], ['#c98be0', '#e0adf0'], ['#f59ab8', '#ffc0d2']], pines: ['#3f8f7a', '#56a88c'], drift: '#ffb347', hills: ['#7fb98a', '#8f9fc8'] };
const NIGHT = { sky: '#6a68b0', light: '#cfd0ff' }, DAY = { sky: '#c3b8f2', light: '#fff0dc' }, DUSK = { sky: '#f7b3b8', light: '#ffd8b0' };

const FOLK = {
  ember: { name: 'Ember', at: [4.6, -3.1], face: -0.35, size: 1.2 },
  moss: { name: 'Moss', at: [-6.6, 0.3], face: 0.4, size: 1.2 },
  opal: { name: 'Opal', at: [5.6, 3.5], face: -0.4, size: 1.2 },
  fable: { name: 'Fable', at: [-5.2, 4.6], face: 0.5, size: 1.2 },
  rook: { name: 'Rook', at: [4.2, 7.3], face: -0.45, size: 1.2 },
  hazel: { name: 'Hazel', at: [-2.5, 0], face: 0.35, size: 1 },
  walnut: { name: 'Walnut', at: [-2.5, 9.6], face: 0.45, size: 1 },
};
const NEST = [0, -3.2];
// Where a rival stands for its week, and where her trophies go. Nobody else makes a home there.
const RIVAL = [2.3, -8.3], TROPHIES = { grudge: [-2.4, 12.3], vesper: [2.4, 12.3], jinx: [-3.7, 12], brine: [3.7, 12] };
const KEEP = [[...RIVAL, 2.4], ...Object.values(TROPHIES).map((at) => [...at, 0.5])];
// How much room a dragon needs once it is grown, and its model's scale as a hatchling, a youngster and full grown.
const ROOM = 1.6, SIZE = [0.55, 0.78, 1];
const huge = (i, stage = 2) => stage === 2 && BABIES[i]?.sculpt !== undefined; // the ones with a sculpt of their own need more room still

export class Hollow extends World {
  constructor(canvas, { flowers, coat, ride }) {
    super(canvas, { flowers, landmarkCount: 0 });
    this.camera.far = 300; // zoomed out, the hills are a long way off
    this.camera.updateProjectionMatrix();
    this.setMount(coat, ride);
  }

  buildLight() {
    this.palette = LAND;
    super.buildLight();
    const hour = new Date().getHours(), s = hour < 6 || hour >= 20 ? NIGHT : hour < 9 || hour >= 17 ? DUSK : DAY;
    this.scene.background = new T.Color(s.sky);
    this.scene.fog = new T.Fog(s.sky, 32, 90);
    this.sun.color.set(s.light);
  }

  buildScenery() {
    const P = LAND, r = rng('hollow'), s = new Shape(), t = new Shape(), h = new Shape();
    const block = (x, z, rad) => this.blocks.push([x, z, rad]);
    D.nest(s, [NEST[0], 0, NEST[1]]); block(...NEST, 2.7);
    D.cave(s, [-10.4, 0, -2.6], 0.55); block(-10.4, -2.6, 2.9);
    D.castle(s, [-5.4, 0, -7.6], 0.3); block(-5.4, -7.6, 2.4);
    D.lavaPool(s, [7.8, 0, -7.2], 3); block(7.8, -7.2, 3.6);
    D.hoard(s, [8.8, 0, 2.2], -0.4); block(8.8, 2.2, 2);
    D.chessmen(s, [6.6, 0, 6.6], -0.45); block(6.6, 6.6, 1.1);
    D.arch(s, [0, 0, 11.4]); block(-1.15, 11.4, 0.5); block(1.15, 11.4, 0.5);
    for (const [x, z, k, c] of [[-7.6, 6, 0.75, ['#7fe3e8', '#b9f3f2']], [11.9, -1.6, 0.8, ['#d59bf2', '#f3cbff']], [9.6, 8.2, 0.7, ['#ff9fc0', '#ffd0df']], [-12.6, -7.2, 0.7, ['#ffd75e', '#fff0a8']]]) { D.crystals(s, [x, 0, z], k, c); block(x, z, k * 1.2); }
    M.landmarks[10].build && s.at([-10.4, 0, 6.8], 0, 1, () => M.landmarks[10].build(s)); block(-10.4, 6.8, 1.7);
    this.scene.add(s.mesh());

    [[2.9, -9.6], [-12.4, 2.4], [12.6, 5.4], [-9.6, -9.6], [6, 10.6], [-5, 12.9]].forEach(([x, z], i) => { M.tree(t, [x, 0, z], 0.85 + (i % 3) * 0.13, P.leaves[i % 3], '#7d5a5c'); block(x, z, 0.5); });
    for (let i = 0; i < 44; i++) {
      const a = (i / 44) * Math.PI * 2, rad = r.range(15.2, 19), x = Math.cos(a) * rad, z = Math.sin(a) * rad;
      if (z > 6) t.add(ball(0.7, 10, 8), P.leaves[i % 3][i % 2], [x, 0.2, z], [1.3, 0.8, 1]);
      else if (i % 3 === 0) M.pine(t, [x, 0, z], r.range(1.1, 1.5), P.pines, null);
      else M.tree(t, [x, 0, z], r.range(1, 1.4), P.leaves[i % 3], '#7d5a5c');
    }
    for (let i = 0; i < 16; i++) {
      const x = r.range(-14, 14), z = r.range(-13, 13);
      if (this.isFree(x, z, 1.1) && !this.onPath(x, z)) t.add(ball(0.3, 9, 7), '#a79db3', [x, 0.05, z], [1.2, 0.7, 1]);
    }
    this.scene.add(t.mesh());

    for (let i = 0; i < 13; i++) {
      const a = Math.PI + (i / 12) * Math.PI, rad = 34 + (i % 3) * 5;
      h.add(ball(9, 20, 12), P.hills[i % 2], [Math.cos(a) * rad, -3, Math.sin(a) * rad * 0.95], [1.3, 0.85 + (i % 3) * 0.15, 1]);
    }
    D.volcano(h, [9, -1, -33]);
    this.scene.add(h.mesh({ shadow: false }));

    this.water = new T.Mesh(new T.CircleGeometry(2.9, 36), D.lavaMaterial());
    this.water.rotation.x = -Math.PI / 2;
    this.water.position.set(7.8, 0.2, -7.2);
    this.scene.add(this.water);
    const puff = new T.MeshBasicMaterial({ color: '#ffd9a0', transparent: true, opacity: 0.4, depthWrite: false });
    this.steam = Array.from({ length: 9 }, (_, i) => {
      const m = new T.Mesh(ball(0.3, 10, 8), puff);
      m.userData = { x: 7.8 + r.range(-2, 2), z: -7.2 + r.range(-1.8, 1.8), t: i / 9 };
      this.scene.add(m);
      return m;
    });
  }

  buildPeople() {
    for (const [id, f] of Object.entries(FOLK)) {
      const g = D.cast[id]();
      g.position.set(f.at[0], 0, f.at[1]);
      g.rotation.y = f.face;
      g.scale.setScalar(f.size);
      g.userData.height *= f.size;
      this.scene.add(g);
      this.people[id] = { id, group: g, name: f.name, host: true, phase: f.at[0] * 1.7, face: f.face, hop: 0 };
      this.blocks.push([...f.at, 0.8 * f.size]);
    }
    // The cave is somewhere to go, too. It has no face, only a doorway.
    const door = new T.Group();
    door.position.set(-9.7, 0, -1.4);
    door.userData = { head: new T.Group(), height: 2.7, kind: 'cave' };
    this.scene.add(door);
    this.people.cave = { id: 'cave', group: door, name: 'Dragon cave', host: false, phase: 0, face: 0, hop: 0 };
    // The locked places. Each is its own doorway, too.
    this.places = {};
    for (const { id, name, at } of PLACES) {
      const g = this.places[id] = looks[id]();
      g.position.set(at[0], 0, at[1]);
      this.scene.add(g);
      this.people[id] = { id, group: g, name, host: false, place: true, phase: at[0], face: 0, hop: 0 };
      this.blocks.push([...at, g.userData.reach]);
    }
    this.player = new T.Group();
    this.player.position.set(0, 0, 3.4);
    this.player.scale.setScalar(0.85);
    this.scene.add(this.player);
    this.path = [];
  }

  // Her own dragon in its color, or a full-grown one she raised, at the size it has on the ground.
  setMount(coat, ride) {
    const g = ride === null ? D.mount(coat) : grownMount(ride);
    this.ride = ride;
    this.mount = { hop: 0, phase: 1, breath: 0 };
    this.player.scale.setScalar(ride === null ? 0.85 : 0.92);
    for (const old of [...this.player.children]) this.drop(old);
    this.player.add(g);
    this.player.userData = g.userData;
  }

  // Which of the locked places are open. `openPlace` opens one while she watches.
  setPlaces(opened) { for (const [id, g] of Object.entries(this.places)) g.userData.settle(opened.includes(id) ? 1 : 0); }
  lightPlaces(seals) { for (const [id, done] of Object.entries(seals)) this.places[id].userData.light?.(done); }
  openPlace(id, then) { this.opening = { id, t: 0, then }; }
  stepPlaces(dt) {
    const o = this.opening;
    if (o) {
      o.t += dt;
      this.places[o.id].userData.settle(Math.max(0, Math.min(1, (o.t - 0.7) / (calm ? 0.6 : 3.2))));
      if (o.t > (calm ? 1.6 : 4.3)) { this.opening = null; o.then(); }
    }
    for (const [id, g] of Object.entries(this.places)) g.userData.tick(calm ? 0 : this.time, o?.id === id && !calm);
  }

  // Takes something out of the hollow, and out of the phone's memory.
  drop(...things) {
    for (const g of things) { g?.removeFromParent(); g?.traverse((o) => { o.geometry?.dispose(); if (o.isInstancedMesh) o.dispose(); }); }
  }

  // The dragons in `list` are out in the hollow. `all` are hers, wherever they are, for their pictures.
  // Little dragons live all over the hollow, and take more room as they grow.
  // The one coming along stays by the player, and its own place is kept for it.
  setBabies(list, buddy = null, all = list) {
    const me = this.player.position, was = this.people['baby' + buddy]?.group.position.clone();
    this.buddy = buddy;
    const before = {};
    for (const id of Object.keys(this.people)) if (id.startsWith('baby')) { before[id] = this.people[id]; delete this.people[id]; }
    this.stages = Object.fromEntries(all.map((b) => [b.i, b.stage]));
    this.bodies = [];
    const taken = [];
    list.forEach(({ i, name, stage }) => {
      const r = rng('home' + i), room = ROOM + (BABIES[i].sculpt !== undefined ? 0.7 : 0); // enough to grow up in, so nobody ever has to move
      let at = [0, 6], most = -9;
      for (let k = 0; k < 600; k++) {
        const a = r() * Math.PI * 2, d = 3.4 + Math.sqrt(r()) * 9.6, x = Math.cos(a) * d, z = Math.sin(a) * d * 0.95 + 1;
        if (!this.isFree(x, z, BABIES[i].sculpt !== undefined && k < 400 ? 2.5 : 0.35 + room * 0.65) || this.onPath(x, z) || KEEP.some(([u, v, r]) => Math.hypot(u - x, v - z) < r + room)) continue;
        const gap = Math.min(0, ...taken.map(([u, v, s]) => Math.hypot(u - x, v - z) - s - room))
          - Object.values(FOLK).filter((f) => Math.abs(f.at[0] - x) < 1.9 && z > f.at[1] && z - f.at[1] < 4.6).length; // not in front of a host
        if (gap > most) { most = gap; at = [x, z]; }
        if (gap >= 0) break;
      }
      taken.push([...at, room]);
      if (i === this.ride) return; // out flying, but its place is kept
      if (i === buddy) at = was ? [was.x, was.z] : this.nearestFree(me.x - 1.5, me.z + 0.5);
      else if (stage === 2) this.bodies.push([...at, huge(i) ? 1.5 : 1]);
      const old = before['baby' + i], g = old?.stage === stage ? old.group : baby(i, stage);
      if (g === old?.group) delete before['baby' + i];
      g.position.set(at[0], 0, at[1]);
      g.rotation.set(0, r.range(-0.6, 0.6), 0);
      this.scene.add(g);
      this.people['baby' + i] = { id: 'baby' + i, baby: i, stage, group: g, name, host: false, phase: i * 1.3, face: g.rotation.y, hop: 0 };
    });
    this.drop(...Object.values(before).map((who) => who.group));
  }

  // Full-grown dragons are too big to fly through. They count only for finding the way,
  // so the flowers already in the meadow stay where they are.
  around(find) {
    const n = this.blocks.length;
    this.blocks.push(...(this.bodies ?? []), ...(this.people.rival ? [[...RIVAL, 1.8]] : []), ...(this.won ?? []).map((id) => [...TROPHIES[id], 0.5]));
    this.grid = null;
    try { return find(); } finally { this.blocks.length = n; this.grid = null; }
  }
  // Somebody this big needs a little more room to talk.
  visit(id, then) {
    if (id === 'baby' + this.buddy) { // it is right here, so it only has to turn around
      const p = this.people[id].group.position.clone();
      super.visit(id, then);
      this.waiting = true;
      this.people[id].group.position.copy(p);
      return;
    }
    const who = this.people[id], far = 1.7 + (who.stage === 2 ? 0.9 : 0) + (huge(who.baby, who.stage) ? 1 : 0) + (id === 'rival' ? 2 : 0) + (this.ride === null ? 0 : huge(this.ride) ? 1.4 : 0.7);
    if (far === 1.7) { super.visit(id, then); return; }
    const p = who.group.position.clone(), dx = Math.max(-1.2, Math.min(1.2, this.player.position.x - p.x));
    this.walkTo(...this.nearestFree(p.x + dx, p.z + far), () => { this.facing = p; then?.(); });
  }
  nudgePlayer() { this.around(() => super.nudgePlayer()); }

  // A ring of sparks, a wiggle, and there it stands, a size bigger.
  // The one coming along keeps up, on its own small wings.
  follow(dt) {
    const who = this.people['baby' + this.buddy];
    if (!who || this.growingUp) return;
    const p = who.group.position, me = this.player.position, dx = me.x - p.x, dz = me.z - p.z, d = Math.hypot(dx, dz), near = 1.7 + (this.ride === null ? 0 : huge(this.ride) ? 1.4 : 0.6) + (who.stage === 2 ? 1 : 0) + (huge(who.baby, who.stage) ? 0.8 : 0);
    who.chase = !this.waiting && d > (who.chase ? near : near + 0.5);
    if (who.chase) {
      const go = Math.min(d - near + 0.02, (3.4 + (d - near) * 1.5) * dt);
      p.x += (dx / d) * go; p.z += (dz / d) * go;
    }
    this.turn(who.group, who.chase || this.waiting ? Math.atan2(dx, dz) : 0.25, dt * 7);
    who.lift = (who.lift ?? 0) + ((who.chase ? 1 : 0) - (who.lift ?? 0)) * Math.min(1, dt * 5);
    if (!calm) p.y += who.lift * (0.6 + Math.sin(this.time * 11) * 0.06);
  }

  grow(i, stage, then) {
    const who = this.people['baby' + i];
    const sparks = new T.Group(), glow = new T.MeshBasicMaterial({ color: '#ffe07a' });
    const great = stage === 2, from = who.group.position.clone();
    // It steps clear first, so there is room for all of it.
    const spot = great && i === this.buddy ? this.nearestFree(this.player.position.x + (from.x < this.player.position.x ? -1 : 1) * (huge(i) ? 3.5 : 2.7), this.player.position.z) : [from.x, from.z], to = new T.Vector3(spot[0], 0, spot[1]);
    for (let k = 0; k < (great ? 34 : 14); k++) sparks.add(new T.Mesh(ball(0.09 + (k % 3) * 0.03, 8, 6), glow));
    sparks.position.copy(to);
    this.scene.add(sparks);
    // For the last and greatest change, a column of light comes down around it.
    const light = great ? new T.Mesh(new T.CylinderGeometry(1.5, 1.9, 16, 24, 1, true), new T.MeshBasicMaterial({ color: '#fff0a8', transparent: true, opacity: 0, depthWrite: false, side: T.DoubleSide })) : null;
    if (light) { light.position.copy(to).setY(8); this.scene.add(light); }
    this.growingUp = { from, to, light, great, who, stage, sparks, t: 0, then, last: great ? 4 : 2.7 };
  }
  stepGrowing(dt) {
    const g = this.growingUp;
    if (!g) return;
    g.t += dt;
    const { who } = g, before = SIZE[g.stage - 1], after = SIZE[g.stage];
    if (g.light) { g.light.material.opacity = 0.75 * Math.max(0, Math.sin(Math.min(1, g.t / 2.6) * Math.PI)); g.light.scale.set(0.7 + g.t * 0.35, 1, 0.7 + g.t * 0.35); }
    if (!g.done) who.group.position.lerpVectors(g.from, g.to, Math.min(1, g.t));
    if (g.t < 1.3) who.group.rotation.z = calm ? 0 : Math.sin(g.t * 24) * 0.05 * g.t;
    else {
      if (!g.done) {
        g.done = true;
        const big = baby(who.baby, g.stage), old = who.group;
        big.position.set(old.position.x, 0, old.position.z);
        big.rotation.y = old.rotation.y;
        this.drop(old);
        this.scene.add(big);
        who.group = big;
        if (g.great) { who.stage = 2; who.breath = 1; who.open = 0; }
        this.stages[who.baby] = g.stage;
      }
      const k = Math.min(1, (g.t - 1.3) / 0.7), e = 1 - (1 - k) ** 3;
      who.group.scale.setScalar(after * (calm ? 1 : before / after + (1 - before / after) * e + Math.sin(k * Math.PI) * 0.12));
    }
    g.sparks.children.forEach((s, k) => {
      const a = k * 0.449 + (calm ? 0 : g.t * 2.4), out = 0.7 + (k % 3) * (g.great ? 0.35 : 0) + Math.max(0, g.t - 1.2) * (g.great ? 2 : 1.3);
      s.position.set(Math.cos(a) * out, 0.2 + ((g.t * 0.9 + k * 0.37) % (g.great ? 3.6 : 1.6)), Math.sin(a) * out);
      s.scale.setScalar(Math.max(0.01, Math.min(1, g.t * 2, (g.last - g.t) * 1.6)));
    });
    if (g.t > g.last) { this.drop(g.sparks, g.light); this.growingUp = null; g.then(); }
  }

  // ---------- a rival, and the trophies ----------

  // `null` is nobody. A rival who has just come drops out of the sky.
  setRival(id, name, { landing = false, then } = {}) {
    if (this.people.rival) { this.drop(this.people.rival.group); delete this.people.rival; }
    this.flight = null;
    if (!id) return;
    const g = this.rivalModel(id);
    g.position.set(RIVAL[0], landing ? 16 : 0, RIVAL[1]);
    this.scene.add(g);
    this.people.rival = { id: 'rival', rival: id, group: g, name, host: false, phase: 0.6, face: 0, hop: 0 };
    if (landing) this.flight = { t: 0, down: true, then };
  }
  rivalModel(id) {
    const g = rivalBody(id), d = g.userData;
    d.all.add(d.motes = swarm(d.element = BREATH[id]));
    return g;
  }
  rivalLeaves(then) { this.flight = { t: 0, down: false, then }; }
  // The spot in front of a rival, for her to stand on.
  beforeRival() { return this.around(() => { this.buildGrid(); return this.nearestFree(RIVAL[0] + 0.6, RIVAL[1] + 4.4); }); }
  get rivalPoint() { return new T.Vector3(RIVAL[0], 0, RIVAL[1]); }

  setTrophies(wins) {
    this.drop(this.trophies);
    this.won = Object.keys(TROPHIES).filter((id) => wins[id]);
    const s = new Shape();
    for (const id of this.won) trophy(s, id, wins[id], [TROPHIES[id][0], 0, TROPHIES[id][1]]);
    this.trophies = s.parts.length ? s.mesh() : null;
    if (this.trophies) this.scene.add(this.trophies);
  }
  trophyPoint(id) { return new T.Vector3(TROPHIES[id][0], 0, TROPHIES[id][1]); }

  // Balls of fire from her dragon to the rival, one for each heart. With none, the rival answers with its own breath.
  strike(hits, then) {
    const who = this.people.rival, shots = new T.Group();
    if (hits) this.mount.breath = 1; else { who.breath = 1; who.hop = 1; }
    for (let i = 0; i < hits; i++) {
      const shot = new T.Group();
      for (const [r, c, o] of [[0.62, '#ff8a2e', 0.35], [0.4, '#ff8a2e', 1], [0.26, '#fff3b8', 1]]) shot.add(new T.Mesh(ball(r, 12, 9), new T.MeshBasicMaterial({ color: c, transparent: o < 1, opacity: o, depthWrite: o === 1 })));
      shot.visible = false;
      shots.add(shot);
    }
    this.scene.add(shots);
    this.volley = { t: 0, hits, shots, then, last: hits ? 1.2 + hits * 0.45 : 1.9, from: this.player.position.clone().setY(1.7), to: this.rivalPoint.setY(2.3) };
  }
  stepBattle(dt) {
    const f = this.flight, g = this.people.rival?.group;
    if (f && g) {
      f.t += dt;
      g.position.y = f.down ? 16 * Math.max(0, 1 - f.t / 0.9) ** 1.4 : 16 * Math.max(0, f.t - 0.4) ** 2;
      if (f.down && f.t > 0.9 && !calm) g.scale.set(1 + Math.max(0, 0.3 - (f.t - 0.9)) * 0.5, 1 - Math.max(0, 0.3 - (f.t - 0.9)) * 0.6, 1 + Math.max(0, 0.3 - (f.t - 0.9)) * 0.5);
      if (f.t > (f.down ? 1.4 : 1.6)) { this.flight = null; g.scale.setScalar(1); if (f.down) this.people.rival.breath = 1; else this.setRival(null); f.then?.(); }
    }
    const v = this.volley;
    if (!v) return;
    v.t += dt;
    let shake = 0;
    v.shots.children.forEach((shot, i) => {
      const k = (v.t - 0.35 - i * 0.45) / 0.5;
      shot.visible = k > 0 && k < 1.5;
      if (k <= 1) shot.position.lerpVectors(v.from, v.to, Math.max(0, k)).y += Math.sin(Math.max(0, k) * Math.PI) * 0.9;
      else { shot.scale.setScalar(1 + (k - 1) * 3.2); shake = Math.max(shake, 1 - (k - 1) / 0.6); }
    });
    if (g && !calm) { g.rotation.x = -shake * 0.16; g.position.x = RIVAL[0] + Math.sin(v.t * 60) * shake * 0.09; }
    if (v.t > v.last) { this.drop(v.shots); this.volley = null; if (g) { g.rotation.x = 0; g.position.x = RIVAL[0]; } v.then(); }
  }

  // `null` is an empty nest. The warmer the egg, from 0 to 1, the more it wobbles.
  setEgg(i, warmth = 0) {
    this.warmth = warmth;
    if (this.egg && this.eggIs === i) return;
    this.drop(this.egg);
    this.egg = null;
    this.eggIs = i;
    if (i === null) return;
    this.egg = D.egg(i);
    this.egg.position.set(NEST[0], 1.05, NEST[1]);
    this.scene.add(this.egg);
  }
  get nestPoint() { return new T.Vector3(NEST[0], 0, NEST[1] - 1.6); }

  // ---------- looking around ----------

  ground(e) {
    const ray = new T.Raycaster();
    ray.setFromCamera(new T.Vector2((e.clientX / this.w) * 2 - 1, 1 - (e.clientY / this.h) * 2), this.camera);
    return ray.ray.intersectPlane(new T.Plane(new T.Vector3(0, 1, 0), 0), new T.Vector3());
  }

  // A tap flies there. A drag slides the view, with the ground staying under the finger.
  // Two fingers zoom, and the ground stays under them too.
  listen() {
    const c = this.canvas, fingers = new Map();
    let grip = null, pinch = null;
    const hold = (id, x, y, dragging) => { grip = { id, x, y, at: this.ground({ clientX: x, clientY: y }), dragging }; };
    const spread = () => {
      const [a, b] = [...fingers.values()];
      return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, gap: Math.max(20, Math.hypot(a.x - b.x, a.y - b.y)) };
    };
    c.addEventListener('pointerdown', (e) => {
      if (fingers.size > 1 || this.focusOn || this.paused) return;
      fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      this.glide = null;
      c.setPointerCapture(e.pointerId);
      if (fingers.size === 1) { hold(e.pointerId, e.clientX, e.clientY, false); return; }
      const s = spread();
      grip = null;
      pinch = { zoom: this.zoom, gap: s.gap, at: this.ground({ clientX: s.x, clientY: s.y }) };
    });
    c.addEventListener('pointermove', (e) => {
      const finger = fingers.get(e.pointerId);
      if (!finger) return;
      finger.x = e.clientX; finger.y = e.clientY;
      if (this.focusOn || this.paused) return;
      if (pinch) {
        const s = spread();
        this.zoomTo((pinch.zoom * pinch.gap) / s.gap, s.x, s.y, pinch.at);
        return;
      }
      if (e.pointerId !== grip?.id) return;
      if (!grip.dragging) {
        if (Math.hypot(e.clientX - grip.x, e.clientY - grip.y) < 12) return;
        grip.dragging = true;
        grip.at = this.ground(e); // start from here, so the view does not jump
        c.style.cursor = 'grabbing';
      }
      const now = this.ground(e);
      if (!now || !grip.at) return;
      const was = this.pan ?? this.look, to = this.look.clone().add(grip.at).sub(now), dt = Math.max(8, e.timeStamp - (grip.t ?? e.timeStamp - 16)) / 1000;
      this.pan = this.inside(to);
      grip.speed = [(this.pan.x - was.x) / dt, (this.pan.z - was.z) / dt];
      grip.t = e.timeStamp;
    });
    const end = (e) => {
      if (!fingers.delete(e.pointerId)) return;
      if (pinch) { // the finger that stays goes on dragging, and never counts as a tap
        pinch = null;
        for (const [id, f] of fingers) hold(id, f.x, f.y, true);
        return;
      }
      const g = grip;
      grip = null;
      c.style.cursor = '';
      if (e.type !== 'pointerup' || !g) return;
      if (!g.dragging) this.tap(e.clientX, e.clientY);
      else if (g.speed && !calm && e.timeStamp - g.t < 80) this.glide = g.speed.map((v) => Math.max(-14, Math.min(14, v)));
    };
    for (const what of ['pointerup', 'pointercancel', 'lostpointercapture']) c.addEventListener(what, end);
    // Safari has its own pinch for the whole page. It must not join in.
    c.addEventListener('gesturestart', (e) => e.preventDefault());
    // On a computer: the wheel, or a pinch on the trackpad.
    c.addEventListener('wheel', (e) => {
      e.preventDefault();
      if (this.focusOn || this.paused || fingers.size) return;
      this.glide = null;
      const turn = e.deltaY * (e.deltaMode ? 20 : 1) * (e.ctrlKey ? 0.01 : 0.0015);
      this.zoomTo(this.zoom * Math.exp(Math.max(-0.3, Math.min(0.3, turn))), e.clientX, e.clientY, this.ground(e));
    }, { passive: false });
  }
  // Far enough out to fit the whole hollow on this screen, whatever its shape.
  get farthest() { return Math.max(13.8 / (0.344 * this.camera.aspect) + 9, 34) / (15.44 * this.reach); }
  // `at` is the spot on the ground that stays under (x, y).
  zoomTo(zoom, x, y, at) {
    this.zoom = Math.max(0.55, Math.min(this.farthest, zoom));
    if (this.path.length && !this.pan) { this.dist = this.zoom; return; } // in flight, the view stays with her
    this.pan = this.inside(this.look);
    this.moveCamera(0, true);
    this.camera.updateMatrixWorld();
    const now = this.ground({ clientX: x, clientY: y });
    if (now && at) { this.pan = this.inside(this.look.clone().add(at).sub(now)); this.moveCamera(0, true); }
  }
  resize() {
    super.resize();
    this.zoom = Math.min(this.zoom, this.farthest);
  }
  // The farther out, the closer the view keeps to the middle, so it is never mostly empty meadow.
  // A wide screen keeps some slack, because the panel covers part of the hollow there.
  inside(p) {
    const most = 12.5 * Math.min(1, Math.max(this.camera.aspect > 1 ? 0.4 : 0.04, (this.farthest - this.zoom) / Math.max(0.1, this.farthest - 1)));
    const far = Math.hypot(p.x, p.z), k = far > most ? most / far : 1;
    return new T.Vector3(p.x * k, 0, p.z * k);
  }
  // Going somewhere, or talking to somebody, brings the view back to the player.
  walkTo(...where) { this.pan = this.glide = null; this.waiting = false; this.around(() => super.walkTo(...where)); }
  focusHost(id) { const who = this.people[id]; if (who.place) { this.focusPlace(id); return; } if (id === 'rival' || huge(who.baby, who.stage)) this.focus(who.group.position, 1); else super.focusHost(id); }
  // Something to watch, with no card over it: the middle of the whole screen.
  watch(point) { this.focus(point, 1); this.focusOn.open = true; }
  focusPlace(id, low = false) { const p = this.places[id].position; super.focus(new T.Vector3(p.x, 0, p.z - (this.places[id].userData.lift ?? 0) - (this.camera.aspect > 1 ? 0.6 : this.opening ? 2 : low ? 2.4 : 0.2)), 1.12); this.pan = this.glide = null; }
  focus(point, zoom) {
    this.pan = this.glide = null;
    // A legendary one is so tall that the view has to stand back to get its head in.
    const tall = point && zoom === 1 && Object.values(this.people).some((who) => (who.id === 'rival' || BABIES[who.baby]?.sculpt !== undefined) && who.group.position.distanceTo(point) < 0.3);
    if (tall) super.focus(point.clone().add(new T.Vector3(0, 0, -2.1)), 1.5); else super.focus(point, zoom);
  }
  moveCamera(dt, snap) {
    this.aimCamera(dt, snap);
    // It also rises as it moves out, so that dragons do not hide behind each other.
    if (this.dist > 1.01) {
      const rise = Math.min(1, (this.dist - 1) / Math.max(0.1, this.farthest - 1)), up = 0.638 + rise * 0.36, d = this.dist * this.reach;
      this.camera.position.set(this.look.x, 15.44 * d * Math.sin(up), this.look.z + 15.44 * d * Math.cos(up));
      this.camera.lookAt(this.look.x, 0.9, this.look.z + this.sink * d);
    }
    // From farther out, the haze and the shadows have to reach farther, and a thumb covers more.
    const out = Math.max(1, this.dist), sun = this.sun.shadow.camera, wide = Math.min(24, 13 * out);
    this.scene.fog.near = 32 * out; this.scene.fog.far = 90 * out;
    this.thumb = Math.max(26, 58 / out);
    if (Math.abs(sun.right - wide) > 0.5 || (out === 1 && sun.right !== 13)) { sun.left = sun.bottom = -wide; sun.right = sun.top = wide; sun.updateProjectionMatrix(); }
  }
  aimCamera(dt, snap) {
    if (this.focusOn || (!this.pan && this.zoom <= 1)) return super.moveCamera(dt, snap);
    const me = this.player;
    if (this.pan && this.glide) {
      this.pan = this.inside(this.pan.add(new T.Vector3(this.glide[0] * dt, 0, this.glide[1] * dt)));
      this.glide = this.glide.map((v) => v * Math.exp(-dt * 5));
      if (Math.hypot(...this.glide) < 0.05) this.glide = null;
    }
    if (this.pan) { this.look.x = this.pan.x; this.look.z = this.pan.z; }
    // The camera follows whatever stands where the player does, so let it follow the view instead.
    this.player = { position: this.pan ?? this.inside(me.position) };
    super.moveCamera(dt, snap);
    this.player = me;
  }

  // The egg shakes, the shell falls open and somebody new looks out.
  hatch(i, then) { this.hatching = { i, t: 0, then }; }

  step(dt) {
    super.step(dt);
    const t = this.time, moving = this.path.length > 0;
    const flap = (d, speed, how) => d.flaps?.forEach((w) => { w.rotation.z = w.userData.side * (0.12 + Math.sin(speed) * how); w.rotation.y = -w.userData.side * -0.25; });
    // Off she goes: the dragon lifts into the air to travel, and lands to talk.
    // The great ones keep their wings folded, and spread them to fly, to say hello and to breathe.
    const grand = (d, who, open, how) => {
      if ((who.hop > 0.9 || (!calm && (t + who.phase * 4) % 23 < dt)) && !(who.breath > 0)) who.breath = 1;
      who.breath = Math.max(0, (who.breath ?? 0) - dt / 2);
      who.open = (who.open ?? 0) + (Math.max(open, who.breath > 0 ? 1 : 0) - (who.open ?? 0)) * Math.min(1, dt * 4);
      const speed = calm ? 0 : t * (1.5 + open * 7) + who.phase;
      d.flaps.forEach((w) => { w.rotation.z = w.userData.side * (0.04 + who.open * 0.16 + Math.sin(speed) * how); w.rotation.y = w.userData.side * (d.fold ?? 1.02) * (1 - who.open * 0.83); });
      d.head.rotation.x = -Math.sin(who.breath * Math.PI) * 0.22;
      d.gem.scale.setScalar(1 + Math.sin(t * 2.4 + who.phase) * 0.08 + who.breath * 0.35);
      drift(d.motes, calm ? 0 : t + who.phase, who.breath, d);
      d.tick?.(calm ? 0 : t);
    };
    const me = this.player.userData;
    this.joy = Math.max(0, (this.joy ?? 0) - dt);
    this.lift = (this.lift ?? 0) + ((moving || this.joy > 0 ? 1 : 0) - (this.lift ?? 0)) * Math.min(1, dt * 5);
    me.all.position.y = this.lift * (0.75 + (calm ? 0 : Math.sin(t * 12) * 0.07));
    me.all.rotation.x = this.lift * 0.16;
    if (me.epic) grand(me, this.mount, Math.max(0.25, this.lift), 0.05 + this.lift * 0.4);
    else flap(me, calm ? 0 : t * (4 + this.lift * 10), 0.1 + this.lift * 0.5);
    for (const who of Object.values(this.people)) {
      if (who.group.userData.epic) grand(who.group.userData, who, 0, 0.05);
      else if (!who.place) flap(who.group.userData, t * (who.baby === undefined ? 1.6 : [3, 2.4, 1.7][who.stage]) + who.phase, 0.14 + (who.hop > 0 ? 0.3 : 0));
      if (!who.group.userData.epic && !who.place) who.group.userData.tick?.(calm ? 0 : t);
      if (who.baby !== undefined && !calm) who.group.position.y = who.stage === 2 ? 0 : Math.max(0, Math.sin(t * 1.3 + who.phase * 2) - 0.75) * 0.9 + (who.hop > 0 ? Math.abs(Math.sin(who.hop * 9)) * 0.4 : 0);
    }
    this.follow(dt);
    this.stepGrowing(dt);
    this.stepBattle(dt);
    this.stepPlaces(dt);
    if (this.water) this.water.material.emissiveIntensity = 0.5 + Math.sin(t * 1.4) * 0.12;
    const h = this.hatching;
    if (h) {
      h.t += dt;
      if (h.t < 2.2) this.egg.rotation.z = Math.sin(h.t * 22) * 0.05 * h.t;
      else if (!h.shell) {
        this.drop(this.egg);
        h.shell = D.egg(h.i, { cracked: true });
        h.kid = baby(h.i);
        for (const o of [h.shell, h.kid]) { o.position.set(NEST[0], 1.05, NEST[1]); this.scene.add(o); }
        h.kid.scale.setScalar(0.7);
      } else {
        const k = Math.min(1, (h.t - 2.2) * 1.6);
        h.kid.position.y = 1.05 + k * 0.62 + Math.sin(k * Math.PI) * 0.7;
        flap(h.kid.userData, t * 14, 0.4);
        if (h.t > 3.6 && h.then) { const f = h.then; h.then = null; f(); }
      }
    } else if (this.egg && !calm) this.egg.rotation.z = Math.max(0, Math.sin(t * 0.9) - 0.92 + this.warmth * 0.35) * Math.sin(t * 30) * 0.3;
  }
  endHatch() {
    const h = this.hatching;
    this.hatching = null;
    if (h) this.drop(h.shell, h.kid);
    this.egg = null;
    this.eggIs = null;
  }

  // A cut-out portrait of anything, drawn the first time it is asked for.
  portrait(key, make, room = 0.66) {
    this.pictures ??= {};
    if (this.pictures[key]) return this.pictures[key];
    if (!this.studio) {
      this.studio = new T.Scene();
      const sun = new T.DirectionalLight('#fff4dc', 2.8);
      sun.position.set(-3, 5, 6);
      this.studio.add(new T.HemisphereLight('#f4f8ff', '#e0ccb0', 1.7), sun);
      this.lens = new T.PerspectiveCamera(22, 1, 0.5, 60);
    }
    const g = make();
    g.userData.flaps?.forEach((w) => { w.rotation.z = w.userData.side * 0.2; });
    hideLight(g);
    this.studio.add(g);
    g.updateMatrixWorld(true);
    const [lo, hi] = bounds(g), mid = lo.clone().add(hi).multiplyScalar(0.5), size = hi.clone().sub(lo).length() / 2, d = (size * room) / Math.sin((11 * Math.PI) / 180);
    this.lens.position.set(mid.x + 0.3 * d, mid.y + 0.16 * d, mid.z + 0.94 * d);
    this.lens.lookAt(mid);
    const shot = this.shoot(this.studio, this.lens, 256, 256);
    this.drop(g);
    return (this.pictures[key] = shot.toDataURL());
  }
  picture(id) {
    if (id.startsWith('baby')) { const i = +id.slice(4), stage = this.stages?.[i] ?? 0; return this.portrait(`${id}-${stage}`, () => baby(i, stage), stage === 2 ? 0.78 : 0.66); }
    if (id.startsWith('grown')) return this.portrait(id, () => baby(+id.slice(5), 2), 0.72); // for the shadow of one still in its egg
    if (id.startsWith('rival-')) return this.portrait(id, () => rivalBody(id.slice(6)), 0.72);
    if (id.startsWith('egg')) return this.portrait(id, () => D.egg(+id.slice(3)));
    if (keepers[id]) return this.portrait(id, keepers[id]);
    if (id.startsWith('coat-')) return this.portrait(id, () => D.mount(id.slice(5)));
    return this.portrait(id, D.cast[id]);
  }
}

function bounds(group) {
  const lo = new T.Vector3(1e9, 1e9, 1e9), hi = new T.Vector3(-1e9, -1e9, -1e9), v = new T.Vector3();
  group.traverse((o) => {
    const p = o.geometry?.attributes.position;
    for (let i = 0; p && i < p.count; i += 3) { v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld); lo.min(v); hi.max(v); }
  });
  return [lo, hi];
}
