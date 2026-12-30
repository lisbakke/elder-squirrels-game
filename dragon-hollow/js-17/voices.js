// Animal voices and wooden notes, made from scratch. Each one takes an audio context,
// somewhere to play into, a start time and a pitch (1 is usual), and returns when it ends.
const hiss = new WeakMap();
export function noise(ctx) {
  if (!hiss.has(ctx)) {
    const b = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    hiss.set(ctx, b);
  }
  const s = ctx.createBufferSource();
  s.buffer = hiss.get(ctx);
  s.loop = true;
  return s;
}

const filter = (ctx, type, freq, q = 0.7) => { const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q; return f; };
const between = (lo, hi) => lo + Math.random() * (hi - lo);

// Up quickly and away softly, so nothing ever clicks.
function shape(ctx, t, len, volume, rise = 0.2) {
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(volume, t + len * rise);
  g.gain.setTargetAtTime(0, t + len * rise, (len * (1 - rise)) / 4);
  return g;
}

// One syllable: the pitch slides through three points, with a little breath on top.
function call(ctx, out, t, { from, top, to, len, volume, type = 'sawtooth', soft = 2.2, breath = 0.25, rise = 0.2, roll = 0 }) {
  const osc = ctx.createOscillator(), mouth = filter(ctx, 'lowpass', top * soft, 0.9), g = shape(ctx, t, len, volume, rise);
  osc.type = type;
  osc.frequency.setValueAtTime(from, t);
  osc.frequency.exponentialRampToValueAtTime(top, t + len * 0.35);
  osc.frequency.exponentialRampToValueAtTime(to, t + len);
  let voice = osc.connect(mouth);
  if (roll) { // a rolled r, for cats
    const flutter = ctx.createGain(), wave = ctx.createOscillator(), depth = ctx.createGain();
    flutter.gain.value = 0.6; depth.gain.value = 0.4; wave.frequency.value = roll;
    wave.connect(depth).connect(flutter.gain);
    wave.start(t); wave.stop(t + len * 1.5);
    voice = voice.connect(flutter);
  }
  voice.connect(g).connect(out);
  osc.start(t); osc.stop(t + len * 1.5);
  if (breath) {
    const air = noise(ctx);
    air.connect(filter(ctx, 'bandpass', top * 1.3, 1.6)).connect(shape(ctx, t, len * 0.8, volume * breath, rise)).connect(out);
    air.start(t, Math.random() * 3); air.stop(t + len * 1.5);
  }
  return t + len;
}

// The quick, bubbling squirrel chatter. It speeds up a touch and lilts upward when happy.
export function chitter(ctx, out, t, pitch = 1, { notes = 5, volume = 0.2, lift = 0.05 } = {}) {
  for (let i = 0; i < notes; i++) {
    const p = pitch * (1 + lift * i) * between(0.96, 1.04), loud = volume * (i % 2 ? 0.75 : 1) * between(0.85, 1);
    call(ctx, out, t, { from: 1050 * p, top: 1900 * p, to: 1150 * p, len: 0.05, volume: loud, breath: 0.5 });
    t += 0.074 - Math.min(i, 5) * 0.002 + between(0, 0.008);
  }
  return t;
}

// "Kuk, kuk?" and a chatter: a squirrel saying hello.
export function kuk(ctx, out, t, pitch = 1, volume = 0.2) {
  call(ctx, out, t, { from: 760 * pitch, top: 1250 * pitch, to: 700 * pitch, len: 0.075, volume, breath: 0.6, rise: 0.12 });
  return t + 0.15;
}
export function hello(ctx, out, t, pitch = 1) {
  t = kuk(ctx, out, t, pitch);
  t = kuk(ctx, out, t, pitch * 1.12);
  return chitter(ctx, out, t + 0.03, pitch, { notes: 4 });
}

// "Muk muk": a puzzled mumble with its mouth full. Kind, never a buzzer.
export function mumble(ctx, out, t, pitch = 1, volume = 0.17) {
  call(ctx, out, t, { from: 560 * pitch, top: 660 * pitch, to: 480 * pitch, len: 0.12, volume, type: 'triangle', breath: 0.12, soft: 3 });
  return call(ctx, out, t + 0.17, { from: 500 * pitch, top: 560 * pitch, to: 390 * pitch, len: 0.17, volume: volume * 0.9, type: 'triangle', breath: 0.12, soft: 3 });
}

export function purr(ctx, out, t, pitch = 1, len = 1.7) {
  for (const [at, long, tone, vol] of [[0, len * 0.52, 420, 0.5], [len * 0.56, len * 0.44, 330, 0.4]]) { // in, then out
    const from = t + at, air = noise(ctx), flutter = ctx.createGain(), wave = ctx.createOscillator(), depth = ctx.createGain(), g = ctx.createGain();
    wave.type = 'triangle'; wave.frequency.value = 25 * pitch;
    flutter.gain.value = 0.45; depth.gain.value = 0.55;
    wave.connect(depth).connect(flutter.gain);
    g.gain.setValueAtTime(0, from);
    g.gain.linearRampToValueAtTime(vol, from + long * 0.3);
    g.gain.setValueAtTime(vol, from + long * 0.65);
    g.gain.linearRampToValueAtTime(0, from + long);
    air.connect(filter(ctx, 'bandpass', tone * pitch, 1.1)).connect(flutter).connect(g).connect(out);
    air.start(from, Math.random() * 2); air.stop(from + long);
    wave.start(from); wave.stop(from + long);
  }
  return t + len;
}
export const mrrp = (ctx, out, t, pitch = 1) => call(ctx, out, t, { from: 330 * pitch, top: 520 * pitch, to: 700 * pitch, len: 0.24, volume: 0.17, roll: 27, breath: 0.1, soft: 2.6 });

// Capybaras really do whistle and click.
export function capybara(ctx, out, t, pitch = 1) {
  t = call(ctx, out, t, { from: 780 * pitch, top: 1280 * pitch, to: 1050 * pitch, len: 0.26, volume: 0.16, type: 'triangle', breath: 0.08, rise: 0.35 }) + 0.05;
  for (let i = 0; i < 4; i++) t = call(ctx, out, t, { from: 420 * pitch, top: 560 * pitch, to: 380 * pitch, len: 0.045, volume: 0.13, breath: 0.3 }) + 0.035;
  return t;
}
export function snuffle(ctx, out, t, pitch = 1) {
  for (const [gap, len, vol] of [[0, 0.09, 0.5], [0.13, 0.07, 0.4], [0.11, 0.07, 0.45], [0.2, 0.15, 0.5]]) {
    t += gap;
    const air = noise(ctx), nose = filter(ctx, 'bandpass', 900 * pitch, 2.2);
    nose.frequency.setValueAtTime(900 * pitch, t);
    nose.frequency.linearRampToValueAtTime(1700 * pitch, t + len);
    air.connect(nose).connect(shape(ctx, t, len, vol, 0.4)).connect(out);
    air.start(t, Math.random() * 3); air.stop(t + len * 1.5);
  }
  return t + 0.15;
}
export function yip(ctx, out, t, pitch = 1) {
  call(ctx, out, t, { from: 620 * pitch, top: 1150 * pitch, to: 640 * pitch, len: 0.11, volume: 0.17, breath: 0.3 });
  return call(ctx, out, t + 0.17, { from: 700 * pitch, top: 1300 * pitch, to: 760 * pitch, len: 0.14, volume: 0.17, breath: 0.3 });
}
export const hum = (ctx, out, t, pitch = 1) => call(ctx, out, t, { from: 250 * pitch, top: 330 * pitch, to: 265 * pitch, len: 0.6, volume: 0.2, type: 'triangle', breath: 0.05, soft: 4, rise: 0.3 });

// A note on a little wooden xylophone.
export function wood(ctx, out, t, freq, volume = 0.2) {
  for (const [times, len, vol] of [[1, 0.55, volume], [3.93, 0.09, volume * 0.3]]) {
    const osc = ctx.createOscillator(), g = ctx.createGain();
    osc.frequency.value = freq * times;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.004);
    g.gain.setTargetAtTime(0, t + 0.004, len / 5);
    osc.connect(g).connect(out);
    osc.start(t); osc.stop(t + len * 1.6);
  }
  return t + 0.12;
}
