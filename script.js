const WIN_COMBOS = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

const cells = document.querySelectorAll('.cell');
const turnText = document.getElementById("currentPlayer");
const message = document.getElementById("message");
const restartBtn = document.getElementById("restartBtn");
const undoBtn = document.getElementById("undoBtn");
const aiToggle = document.getElementById("aiToggle");

let board = Array(9).fill(null);
let current = "X";
let history = [];
let gameOver = false;

function start() {
  board.fill(null);
  history = [];
  gameOver = false;
  current = "X";
  turnText.textContent = current;
  message.textContent = "";
  cells.forEach(c=>{
    c.textContent = "";
    c.classList.remove("win");
    c.disabled = false;
  });
}

function clickCell(e){
  const idx = e.target.dataset.index;
  if (board[idx] || gameOver) return;

  makeMove(idx, current);

  if (!gameOver && aiToggle.checked && current === "O") {
    setTimeout(() => {
      const move = bestMove();
      if (move !== null) makeMove(move, "O");
    }, 300);
  }
}

function makeMove(idx, player){
  board[idx] = player;
  history.push(idx);
  cells[idx].textContent = player;
  cells[idx].disabled = true;

  const win = checkWin();
  if (win) {
    message.textContent = player + " wins!";
    highlight(win);
    gameOver = true;
    return;
  }

  if (board.every(x=>x)) {
    message.textContent = "Draw!";
    gameOver = true;
    return;
  }

  current = current === "X" ? "O" : "X";
  turnText.textContent = current;
}

function checkWin(){
  for (let combo of WIN_COMBOS){
    const [a,b,c]=combo;
    if (board[a] && board[a]===board[b] && board[a]===board[c]) return combo;
  }
  return null;
}

function highlight(combo){
  combo.forEach(i => cells[i].classList.add("win"));
}

function undo(){
  if (!history.length || gameOver) return;
  const idx = history.pop();
  board[idx] = null;
  cells[idx].textContent = "";
  cells[idx].disabled = false;
  message.textContent = "";
  current = current === "X" ? "O" : "X";
  turnText.textContent = current;
}

function bestMove(){
  for (let i=0;i<9;i++){
    if (!board[i]) return i;
  }
  return null;
}

cells.forEach(c=>c.addEventListener("click", clickCell));
restartBtn.addEventListener("click", start);
undoBtn.addEventListener("click", undo);

start();
