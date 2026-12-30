// The rules of chess: who can go where, and when it is check or checkmate.
// Squares are numbered 0 to 63, from a8 to h1, as a position is written. White pieces are capitals.
export const square = (name) => 'abcdefgh'.indexOf(name[0]) + (8 - name[1]) * 8;
export const nameOf = (sq) => 'abcdefgh'[sq % 8] + (8 - (sq >> 3));
export const isWhite = (p) => p === p.toUpperCase();

const STRAIGHT = [[1, 0], [-1, 0], [0, 1], [0, -1]], SLANTED = [[1, 1], [1, -1], [-1, 1], [-1, -1]], ALL = [...STRAIGHT, ...SLANTED];
const JUMPS = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]];
const SLIDES = { B: SLANTED, R: STRAIGHT, Q: ALL }, STEPS = { N: JUMPS, K: ALL };

// 'board turn castling en-passant', as in the first four parts of a FEN.
export function read(fen) {
  const [rows, turn, castling, ep] = fen.split(' ');
  return { board: [...rows.replace(/\d/g, (n) => '.'.repeat(n)).replace(/\//g, '')], white: turn === 'w', castling: castling === '-' ? '' : castling, ep: ep && ep !== '-' ? square(ep) : -1 };
}

// Every square that a line of steps from `sq` meets, one direction at a time.
function* reach(sq, [dx, dy], far) {
  let x = sq % 8, y = sq >> 3;
  for (let i = 0; i < far; i++) {
    x += dx; y += dy;
    if (x < 0 || x > 7 || y < 0 || y > 7) return;
    yield y * 8 + x;
  }
}

export function attacked(board, sq, byWhite) {
  const mine = (p, kinds) => p !== '.' && isWhite(p) === byWhite && kinds.includes(p.toUpperCase());
  for (const d of ALL) {
    let far = 0;
    for (const to of reach(sq, d, 8)) {
      far++;
      const p = board[to];
      if (p === '.') continue;
      const slanted = d[0] && d[1];
      if (mine(p, slanted ? 'BQ' : 'RQ') || (far === 1 && mine(p, 'K'))) return true;
      if (far === 1 && slanted && mine(p, 'P') && d[1] === (byWhite ? 1 : -1)) return true;
      break;
    }
  }
  return JUMPS.some((d) => [...reach(sq, d, 1)].some((to) => mine(board[to], 'N')));
}
export const inCheck = ({ board, white }) => attacked(board, board.indexOf(white ? 'K' : 'k'), !white);

// The position after a move. A pawn that gets across becomes a queen, unless something else is asked for.
export function play(pos, { from, to, into = 'q' }) {
  const board = [...pos.board], p = board[from], kind = p.toUpperCase(), white = pos.white;
  board[to] = p;
  board[from] = '.';
  if (kind === 'P') {
    if (to === pos.ep) board[to + (white ? 8 : -8)] = '.';
    if (to < 8 || to > 55) board[to] = white ? into.toUpperCase() : into;
  }
  if (kind === 'K' && Math.abs(to - from) === 2) {
    const corner = to > from ? from + 3 : from - 4;
    board[(from + to) / 2] = board[corner];
    board[corner] = '.';
  }
  const lost = { 60: 'KQ', 4: 'kq', 63: 'K', 56: 'Q', 7: 'k', 0: 'q' };
  const castling = [...pos.castling].filter((c) => !lost[from]?.includes(c) && !lost[to]?.includes(c)).join('');
  return { board, white: !white, castling, ep: kind === 'P' && Math.abs(to - from) === 16 ? (from + to) / 2 : -1 };
}

// Where the piece on `from` may go, leaving its own king safe.
export function movesFrom(pos, from) {
  const { board, white } = pos, p = board[from], to = [];
  if (p === '.' || isWhite(p) !== white) return [];
  const kind = p.toUpperCase(), theirs = (sq) => board[sq] !== '.' && isWhite(board[sq]) !== white;
  if (kind === 'P') {
    const up = white ? -1 : 1, home = white ? 6 : 1;
    for (const sq of reach(from, [0, up], from >> 3 === home ? 2 : 1)) { if (board[sq] !== '.') break; to.push(sq); }
    for (const dx of [-1, 1]) for (const sq of reach(from, [dx, up], 1)) if (theirs(sq) || sq === pos.ep) to.push(sq);
  } else {
    for (const d of SLIDES[kind] ?? STEPS[kind]) for (const sq of reach(from, d, SLIDES[kind] ? 8 : 1)) {
      if (board[sq] === '.' || theirs(sq)) to.push(sq);
      if (board[sq] !== '.') break;
    }
  }
  if (kind === 'K' && !inCheck(pos)) {
    const free = (list) => list.every((sq) => board[sq] === '.'), safe = (sq) => !attacked(board, sq, !white);
    if (pos.castling.includes(white ? 'K' : 'k') && free([from + 1, from + 2]) && safe(from + 1)) to.push(from + 2);
    if (pos.castling.includes(white ? 'Q' : 'q') && free([from - 1, from - 2, from - 3]) && safe(from - 1)) to.push(from - 2);
  }
  return to.filter((sq) => !inCheck({ ...play(pos, { from, to: sq }), white }));
}
export const isMate = (pos) => inCheck(pos) && !pos.board.some((_, sq) => movesFrom(pos, sq).length);

// 'e2e4', or 'e7e8q' for a pawn that gets across.
export const move = (text) => ({ from: square(text), to: square(text.slice(2)), into: text[4] ?? 'q' });
