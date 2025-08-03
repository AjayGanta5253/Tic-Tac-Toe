let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = false;
let xWins = 0;
let oWins = 0;
let playerXName = "Player X";
let playerOName = "Player O";

const winSound = document.getElementById("win-sound");
const invalidSound = document.getElementById("invalid-sound");
const drawSound = document.getElementById("draw-sound");
const resetSound = document.getElementById("reset-sound");

function startGame() {
  const xInput = document.getElementById("playerX").value.trim();
  const oInput = document.getElementById("playerO").value.trim();
  if (!xInput || !oInput) {
    alert("Please enter both player names!");
    return;
  }

  playerXName = xInput;
  playerOName = oInput;
  document.getElementById("x-name").textContent = playerXName;
  document.getElementById("o-name").textContent = playerOName;
  document.querySelector(".game-area").style.display = "block";
  document.querySelector(".player-inputs").style.display = "none";
  gameActive = true;
  renderBoard();
  updateStatus();
}

function renderBoard() {
  const boardElement = document.getElementById("board");
  boardElement.innerHTML = "";
  board.forEach((cell, index) => {
    const cellDiv = document.createElement("div");
    cellDiv.classList.add("cell");
    cellDiv.textContent = cell;
    cellDiv.addEventListener("click", () => handleMove(index));
    boardElement.appendChild(cellDiv);
  });
}

function handleMove(index) {
  if (!gameActive || board[index] !== "") {
    invalidSound.play();
    return;
  }

  board[index] = currentPlayer;
  renderBoard();

  if (checkWinner()) {
    gameActive = false;
    document.getElementById("status").textContent = `${getCurrentPlayerName()} wins!`;
    winSound.play();
    if (currentPlayer === "X") {
      xWins++;
      document.getElementById("x-wins").textContent = xWins;
    } else {
      oWins++;
      document.getElementById("o-wins").textContent = oWins;
    }
    return;
  }

  if (!board.includes("")) {
    gameActive = false;
    document.getElementById("status").textContent = "It's a Draw!";
    drawSound.play();
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  updateStatus();
}

function checkWinner() {
  const wins = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8], 
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8], 
    [0, 4, 8],
    [2, 4, 6]
  ];
  return wins.some(combo =>
    combo.every(i => board[i] === currentPlayer)
  );
}

function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;
  renderBoard();
  updateStatus();
  resetSound.play();
}

function resetScores() {
  xWins = 0;
  oWins = 0;
  document.getElementById("x-wins").textContent = xWins;
  document.getElementById("o-wins").textContent = oWins;
  resetGame();
}

function updateStatus() {
  document.getElementById("status").textContent = `${getCurrentPlayerName()}'s turn`;
}

function getCurrentPlayerName() {
  return currentPlayer === "X" ? playerXName : playerOName;
}
