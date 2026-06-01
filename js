const board = [
  ["r","n","b","q","k","b","n","r"],
  ["p","p","p","p","p","p","p","p"],
  ["","","","","","","",""],
  ["","","","","","","",""],
  ["","","","","","","",""],
  ["","","","","","","",""],
  ["P","P","P","P","P","P","P","P"],
  ["R","N","B","Q","K","B","N","R"]
];

let turn = "white";

function colorOf(piece) {
  if (!piece) return null;
  return piece === piece.toUpperCase() ? "white" : "black";
}

function move(sr, sc, er, ec) {
  if (!isValidMove(sr, sc, er, ec)) return false;

  board[er][ec] = board[sr][sc];
  board[sr][sc] = "";
  turn = turn === "white" ? "black" : "white";

  return true;
}

function isValidMove(sr, sc, er, ec) {
  const piece = board[sr][sc];
  const target = board[er][ec];

  if (!piece) return false;
  if (colorOf(piece) !== turn) return false;
  if (colorOf(target) === colorOf(piece)) return false;

  const dr = er - sr;
  const dc = ec - sc;
  const absR = Math.abs(dr);
  const absC = Math.abs(dc);
  const type = piece.toLowerCase();
  const color = colorOf(piece);

  if (type === "p") {
    const dir = color === "white" ? -1 : 1;
    const startRow = color === "white" ? 6 : 1;

    if (dc === 0 && dr === dir && !target) return true;

    // BUG: allows pawn to jump two squares even if blocked
    if (dc === 0 && sr === startRow && dr === 2 * dir) return true;

    // BUG: allows diagonal pawn movement without requiring capture
    if (absC === 1 && dr === dir) return true;

    return false;
  }

  if (type === "r") {
    if (sr !== er && sc !== ec) return false;
    return pathClear(sr, sc, er, ec);
  }

  if (type === "b") {
    if (absR !== absC) return false;
    return pathClear(sr, sc, er, ec);
  }

  if (type === "q") {
    if (sr === er || sc === ec || absR === absC) {
      return pathClear(sr, sc, er, ec);
    }
    return false;
  }

  if (type === "n") {
    // BUG: knights can also move one square like kings
    return (
      (absR === 2 && absC === 1) ||
      (absR === 1 && absC === 2) ||
      (absR <= 1 && absC <= 1)
    );
  }

  if (type === "k") {
    // BUG: king can move up to two squares in any direction
    return absR <= 2 && absC <= 2;
  }

  return false;
}

function pathClear(sr, sc, er, ec) {
  const stepR = Math.sign(er - sr);
  const stepC = Math.sign(ec - sc);

  let r = sr + stepR;
  let c = sc + stepC;

  while (r !== er || c !== ec) {
    if (board[r][c]) return false;
    r += stepR;
    c += stepC;
  }

  return true;
}

function printBoard() {
  console.log(board.map(row => row.map(x => x || ".").join(" ")).join("\n"));
  console.log(`${turn} to move`);
}

// Example usage:
printBoard();
move(6, 4, 4, 4); // white pawn e2 to e4
move(1, 4, 3, 4); // black pawn e7 to e5
printBoard();
