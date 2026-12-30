// Why a chess move is right, or wrong, in words for somebody who is still learning.
// Everything said here is worked out from the board, so it is true of the position she is looking at.
import { play, movesFrom, inCheck, isMate, isWhite, nameOf } from './chess-rules.js';

export const NAMES = { P: 'pawn', N: 'knight', B: 'bishop', R: 'rook', Q: 'queen', K: 'king' };
export const WORTH = { P: 1, N: 3, B: 3, R: 5, Q: 9, K: 99 };
// The ideas in the puzzles: what to look for while an idea is new, and what it is called once it is found.
export const IDEAS = {
  free: { look: 'Win a piece for free!', tip: 'Look for a piece that nobody is guarding.', title: 'A free piece!' },
  mate: { look: 'Checkmate in one move!', tip: 'Attack the king so that it has nowhere to go.', title: 'Checkmate!' },
  trade: { look: 'Make a good trade!', tip: 'Queen 9, rook 5, bishop 3, knight 3, pawn 1. Give a little, win a lot!', title: 'A good trade!' },
  fork: { look: 'Look for a fork!', tip: 'A fork is one piece attacking two things at once.', title: 'Fork!' },
  mates: { look: null, tip: 'Checks are powerful, because they have to answer.', title: 'Checkmate!' },
  skewer: { look: 'Look for a skewer!', tip: 'Attack a big piece, and take what hides behind it.', title: 'Skewer!' },
  pin: { look: 'Look for a pin!', tip: 'A pinned piece can\'t move, because its king is right behind it.', title: 'Pin!' },
  reveal: { look: 'Look for a hidden attack!', tip: 'Move one piece away, and the one behind it attacks.', title: 'Hidden attack!' },
  lure: { look: 'Get rid of a guard!', tip: 'Make a guard leave, then take what it was guarding.', title: 'The guard is gone!' },
  queen: { look: 'Make a new queen!', tip: 'A pawn that gets all the way across becomes a queen.', title: 'A new queen!' },
  plan: { look: null, tip: '', title: 'That was the best move!' },
};

const kindOf = (pos, sq) => pos.board[sq].toUpperCase();
const nameAt = (pos, sq) => NAMES[kindOf(pos, sq)];
const worthAt = (pos, sq) => WORTH[kindOf(pos, sq)] ?? 0;
const an = (name) => `a ${name}`;
const pass = (pos) => ({ ...pos, white: !pos.white, ep: -1 });
const squares = [...Array(64).keys()];
const mine = (pos, sq, white) => pos.board[sq] !== '.' && isWhite(pos.board[sq]) === white;
const taken = (pos, m) => (pos.board[m.to] !== '.' ? kindOf(pos, m.to) : kindOf(pos, m.from) === 'P' && m.to === pos.ep ? 'P' : null);

// Pieces of one color that bear on a square, whether or not their king would let them go there.
export function guards(board, sq, white) {
  return squares.filter((from) => {
    if (from === sq || board[from] === '.' || isWhite(board[from]) !== white) return false;
    const p = board[from].toUpperCase(), dx = (sq % 8) - (from % 8), dy = (sq >> 3) - (from >> 3), ax = Math.abs(dx), ay = Math.abs(dy);
    if (p === 'P') return ax === 1 && dy === (white ? -1 : 1);
    if (p === 'N') return ax * ay === 2;
    if (p === 'K') return Math.max(ax, ay) === 1;
    if (!(p !== 'R' && ax === ay) && !(p !== 'B' && (!dx || !dy))) return false;
    return between(from, sq).every((x) => board[x] === '.');
  });
}
// The squares strictly between two that share a line.
export function between(a, b) {
  const dx = Math.sign((b % 8) - (a % 8)), dy = Math.sign((b >> 3) - (a >> 3)), out = [];
  for (let at = a + dx + dy * 8; at !== b; at += dx + dy * 8) out.push(at);
  return out;
}
const inLine = (a, b) => { const dx = Math.abs((a % 8) - (b % 8)), dy = Math.abs((a >> 3) - (b >> 3)); return a !== b && (!dx || !dy || dx === dy); };

// What the side to move wins by taking on a square, if both sides keep taking there only while it pays.
const takers = (pos, sq) => squares.filter((from) => mine(pos, from, pos.white) && movesFrom(pos, from).includes(sq)).sort((a, b) => worthAt(pos, a) - worthAt(pos, b));
export function profit(pos, sq) {
  const [from] = pos.board[sq] === '.' ? [] : takers(pos, sq);
  return from === undefined ? 0 : Math.max(0, worthAt(pos, sq) - profit(play(pos, { from, to: sq }), sq));
}
const pinned = (pos, sq) => { const board = [...pos.board], white = isWhite(board[sq]); if (kindOf(pos, sq) === 'K') return false; board[sq] = '.'; return !inCheck({ ...pos, white }) && inCheck({ ...pos, board, white }); };

// ---------- why it is right ----------

function mateWords(pos, m) {
  const after = play(pos, m), king = after.board.indexOf(after.white ? 'K' : 'k'), us = pos.white, by = guards(after.board, king, us), who = nameAt(after, by[0]);
  const near = squares.filter((sq) => sq !== king && Math.max(Math.abs((sq % 8) - (king % 8)), Math.abs((sq >> 3) - (king >> 3))) === 1);
  const own = near.filter((sq) => mine(after, sq, after.white)), front = near.filter((sq) => (sq >> 3) !== (king >> 3)), edge = king < 8 || king > 55;
  const first = by.length > 1 ? 'Two of your pieces attack the king at once' : by[0] === m.to ? `Your ${who} attacks the king` : `You opened the way for your ${who} to attack the king`;
  let text;
  if (by.length === 1 && edge && (by[0] >> 3) === (king >> 3) && front.every((sq) => own.includes(sq))) text = `${first}, and it is stuck behind its own pieces!`;
  else if (own.length === near.length) text = `${first}, and its own pieces are in the way on every side!`;
  else text = `${first}, and it has nowhere safe to go.`;
  if (by.length === 1 && near.includes(by[0])) {
    const [helper] = guards(after.board, by[0], us);
    if (helper !== undefined) text += ` It can't take your ${who}, because your ${nameAt(after, helper)} guards it.`;
  }
  return { text, marks: by };
}

// Everything worth knowing about a puzzle: its idea, and a few words for each of her moves.
export function explain(start, solution) {
  const line = [start];
  for (const m of solution) line.push(play(line.at(-1), m));
  const steps = [], end = line.at(-1), us = line[1].white, won = isMate(end);
  let kind = null;
  const first = solution[1], pos = line[1], after = line[2], reply = solution[2], back = line[3], then = solution[3];
  const mover = nameAt(pos, first.from), got = taken(pos, first), risk = profit(after, first.to), prize = then && taken(back, then), prizeName = prize && NAMES[prize];

  if (won) {
    kind = solution.length === 2 ? 'mate' : 'mates';
    for (let i = 1; i < solution.length; i += 2) {
      const at = line[i], m = solution[i], next = line[i + 1];
      if (i === solution.length - 1) { steps[i] = mateWords(at, m); break; }
      const replies = squares.reduce((n, sq) => n + movesFrom(next, sq).length, 0), who = nameAt(at, m.from), given = solution[i + 1].to === m.to && (WORTH[taken(at, m)] ?? 0) < WORTH[kindOf(at, m.from)];
      steps[i] = { marks: [m.to], text: given ? `You gave up your ${who} on purpose! Checkmate is worth more than any piece.`
        : inCheck(next) ? (replies === 1 ? `Check! Your ${who} left them only one move.` : 'Check! Now the king has to be saved, and there is no time for anything else.')
          : 'Not even a check, but now checkmate is coming and they can\'t stop it.' };
    }
    return { kind, title: IDEAS[kind].title, steps, total: '' };
  }

  const targets = squares.filter((sq) => mine(after, sq, !us) && guards(after.board, sq, us).includes(first.to));
  const forked = targets.filter((sq) => kindOf(after, sq) === 'K' || (worthAt(after, sq) >= 3 && (worthAt(after, sq) > worthAt(after, first.to) || !guards(after.board, sq, !us).length)));
  const moved = reply && nameAt(after, reply.from);
  let idea = null;
  const lately = taken(start, solution[0]);
  if (got && lately && first.to === solution[0].to) {
    kind = 'plan';
    idea = { text: `They took your ${NAMES[lately]}, so you took their ${NAMES[got]} right back.`, marks: [first.to] };
  } else if (got && WORTH[got] >= 3 && !takers(after, first.to).length) {
    const held = guards(after.board, first.to, !us).filter((sq) => kindOf(after, sq) !== 'K');
    if (!held.length) { kind = 'free'; idea = { text: `Nobody was guarding the ${NAMES[got]} on ${nameOf(first.to)}, so you got it for free.`, marks: [first.to] }; }
    else if (held.every((sq) => pinned(after, sq))) { kind = 'pin'; idea = { text: `Their ${nameAt(after, held[0])} is pinned! It can't take back, because then their king would be in check.`, marks: held }; }
  } else if (got && WORTH[got] > WORTH[kindOf(after, first.to)] && WORTH[got] - risk >= 2) {
    kind = 'trade';
    idea = { text: `You took ${an(NAMES[got])} (worth ${WORTH[got]}). They can take back, but only ${an(mover)} (worth ${WORTH[kindOf(pos, first.from)]}).`, marks: [first.to] };
  }
  if (!kind && then) {
    const target = then.to, same = then.from === first.to && reply.to !== target;
    if (same && prize && WORTH[prize] >= 3 && forked.length > 1 && forked.includes(target) && !risk) {
      const names = [...new Set([...forked].sort((a, b) => worthAt(after, b) - worthAt(after, a)).map((sq) => nameAt(after, sq)))];
      kind = 'fork';
      const both = names.length > 1 ? `the ${names.slice(0, 2).join(' and the ')}` : `both ${names[0]}s`;
      idea = { text: `Your ${nameAt(after, first.to)} attacks ${both} at the same time. They can't save both!`, marks: forked };
    } else if (same && prize && WORTH[prize] >= 3 && targets.includes(reply.from) && worthAt(after, reply.from) >= WORTH[prize] && inLine(first.to, target) && between(first.to, target).includes(reply.from)) {
      kind = 'skewer';
      idea = { text: `Your ${nameAt(after, first.to)} attacks the ${moved}. When it steps aside, you can take the ${prizeName} behind it.`, marks: [reply.from, target] };
    } else if (prize && WORTH[prize] >= 3 && mine(after, target, !us) && pinned(after, target)) {
      kind = 'pin';
      idea = { text: `Their ${prizeName} is pinned! It can't get away, because their king is right behind it.`, marks: [target] };
    } else if (then.from !== first.to && prize && WORTH[prize] >= 3 && reply.to !== target && inLine(then.from, target) && kindOf(back, then.from) !== 'N' && between(then.from, target).includes(first.from) && guards(after.board, target, us).includes(then.from)) {
      kind = 'reveal';
      idea = { text: `Your ${mover} moved out of the way, and now your ${nameAt(back, then.from)} attacks their ${prizeName}!`, marks: [then.from, target] };
    } else if (prize && WORTH[prize] >= 3 && reply.to !== target && guards(after.board, target, !us).includes(reply.from) && !guards(back.board, target, !us).length) {
      kind = 'lure';
      idea = { text: `Their ${moved} was guarding the ${prizeName}. You made it leave, and now nobody is!`, marks: [target] };
    }
  }
  const queened = solution.findIndex((m, i) => i % 2 && kindOf(line[i], m.from) === 'P' && (m.to < 8 || m.to > 55));
  if (!kind && queened > 0) {
    kind = 'queen';
    idea = queened === 1 ? { text: 'Your pawn made it all the way across, so now it is a queen!', marks: [first.to] } : first.to === solution[queened].from ? { text: 'Your pawn is running, and they can\'t stop it from becoming a queen!', marks: [first.to] } : { text: 'This helps your pawn become a queen.', marks: [solution[queened].from] };
  }
  kind ??= 'plan';
  steps[1] = idea ?? { text: inCheck(after) ? 'Check! They have to answer that first.' : got ? `You took ${an(NAMES[got])}.` : 'No other move works as well here.', marks: [first.to] };

  for (let i = 3; i < solution.length; i += 2) {
    const m = solution[i], what = taken(line[i], m), now = line[i + 1];
    steps[i] = { marks: [m.to], text: queened === i ? 'And now your pawn is a queen!' : what ? `You took ${an(NAMES[what])}${takers(now, m.to).length ? '' : ', and nobody can take back'}.` : inCheck(now) ? 'Check! They have to answer that first.' : 'No other move works as well here.' };
  }
  // The sum of it all, counting what they can still take back.
  const last = solution.at(-1), haul = [], cost = [];
  solution.forEach((m, i) => { const what = taken(line[i], m); if (what) (i % 2 ? haul : cost).push(what); });
  const sum = (list) => list.reduce((n, p) => n + WORTH[p], 0), still = profit(end, last.to), ahead = sum(haul) - sum(cost) - still;
  const list = (l) => { const names = [...'QRBNP'].filter((p) => l.includes(p)).map((p) => { const n = l.filter((x) => x === p).length; return n > 1 ? `${['two', 'three', 'four', 'five', 'six'][n - 2]} ${NAMES[p]}s` : an(NAMES[p]); }); return names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : names[0]; };
  const total = queened > 0 || ahead < 1 || !haul.length ? '' : cost.length ? `You won ${list(haul)} and gave up ${list(cost)}.` : still ? '' : `You won ${list(haul)}${steps.length > 2 ? ' and lost nothing' : ''}.`;
  return { kind, title: IDEAS[kind].title, steps, total: solution.length > 2 ? total : '' };
}

// ---------- why it is wrong ----------

export function whyNot(pos, made, want, mateNow) {
  const after = play(pos, made), us = pos.white, me = nameAt(pos, made.from), got = taken(pos, made), checked = inCheck(after);
  const replies = squares.flatMap((from) => (mine(after, from, !us) ? movesFrom(after, from).map((to) => ({ from, to })) : []));
  if (!replies.length && !checked) return { text: 'Careful! They would have no move at all, and that makes the game a draw.', marks: [] };
  const mate = replies.find((m) => isMate(play(after, m)));
  if (mate) return { text: `Careful! Then their ${nameAt(after, mate.from)} could checkmate you.`, marks: [mate.from] };
  const [robber] = takers(after, made.to), lost = profit(after, made.to), worth = worthAt(after, made.to), won = WORTH[got] ?? 0;
  const thief = robber !== undefined && nameAt(after, robber);
  if (mateNow && checked) {
    if (robber !== undefined) return { text: `Check! But their ${thief} can take your ${nameAt(after, made.to)}.`, marks: [robber] };
    const king = after.board.indexOf(us ? 'k' : 'K'), run = replies.find((m) => m.from === king), other = replies.find((m) => m.from !== king);
    if (run) return { text: `Check! But the king can still get away to ${nameOf(run.to)}.`, marks: [run.to] };
    const takes = after.board[other.to] !== '.';
    return { text: takes ? `Check! But their ${nameAt(after, other.from)} can take your ${nameAt(after, other.to)}.` : `Check! But their ${nameAt(after, other.from)} can get in the way.`, marks: [other.from] };
  }
  if (lost > won) return { text: got ? `Bad trade! You take ${an(NAMES[got])} (${won}), but their ${thief} takes your ${nameAt(after, made.to)} (${worth}).` : `Careful! Their ${thief} could take your ${me} there.`, marks: [robber] };
  if (mateNow) return { text: 'That doesn\'t attack the king. Look for a check!', marks: [] };
  if (got && lost && lost === won) return { text: `That is an even trade: ${an(NAMES[got])} for ${an(nameAt(after, made.to))}. You can do better!`, marks: [robber] };
  // Something else of hers that would be lost, and that the right move does not leave behind.
  const good = play(pos, want), left = squares.filter((sq) => sq !== made.to && mine(after, sq, us) && kindOf(after, sq) !== 'K' && profit(after, sq) >= 2 && !(mine(good, sq, us) && profit(good, sq) >= 2)).sort((a, b) => worthAt(after, b) - worthAt(after, a));
  if (left.length) { const [by] = takers(after, left[0]); return { text: `Careful! Then their ${nameAt(after, by)} could take your ${nameAt(after, left[0])} on ${nameOf(left[0])}.`, marks: [by, left[0]] }; }
  if (got && won) return { text: `You would win ${an(NAMES[got])}, but there is something even better!`, marks: [] };
  return { text: checked ? 'A check, but there is something better!' : 'You can do better than that. Look for checks and captures!', marks: [], plain: !checked };
}
