// Asks Claude whether two descriptions mean the same thing, where the page is able to:
// through claude.ai when the game is open there, or else through the helper, if there is one.
// It only runs when someone checks an answer. Any trouble at all resolves to null.
import { HELPER } from './config.js';
import { question, verdict } from './judge.js';

const onClaude = typeof window !== 'undefined' && !!window.claude?.use;
let asking = null, waited = null, ready = !onClaude && !!HELPER;
export const canAsk = () => ready;

export function getReady() {
  if (!onClaude) return Promise.resolve(null);
  waited ??= new Promise((r) => setTimeout(r, 4000, null));
  try { asking ??= Promise.resolve(window.claude.use('sample')).then((s) => { ready = !!s; return s; }).catch(() => null); } catch { asking = Promise.resolve(null); }
  return asking;
}

// notes: what was written. Resolves { match: 'yes' | 'unsure' | 'no', which } or null.
export async function sameMeaning(answer, notes, signal) {
  try {
    if (!onClaude) return HELPER ? await askHelper(answer, notes, signal) : null;
    // Signed out, it can take a while to hear that Claude is not available. Wait a few seconds at most, once.
    const sample = await Promise.race([getReady(), waited]);
    if (!sample || signal.aborted) return null;
    return verdict(await sample.json(question(notes, answer), { signal, modelTier: 'quick' }));
  } catch { return null; }
}

async function askHelper(answer, notes, signal) {
  const res = await fetch(HELPER, {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ answer, notes }), signal: AbortSignal.any([signal, AbortSignal.timeout(12000)]),
  });
  return res.ok ? verdict(await res.json()) : null;
}
