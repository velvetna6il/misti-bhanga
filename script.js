const board = document.getElementById("gameBoard");
const scoreDisplay = document.getElementById("score");
const timerDisplay = document.getElementById("timer");
const gameOverScreen = document.getElementById("gameOver");
const finalScore = document.getElementById("finalScore");

const rows = 8, cols = 8;
const candyImages = [
  "images/candy1.png",
  "images/candy2.png",
  "images/candy3.png",
  "images/candy4.png",
  "images/candy5.png",
  "images/candy6.png"
];

let candies = [];
let selected = null;
let score = 0;
let timeLeft = 60;
let timer;

function randomCandy() {
  return candyImages[Math.floor(Math.random() * candyImages.length)];
}

function createBoard() {
  board.innerHTML = "";
  candies = [];
  for (let r = 0; r < rows; r++) {
    candies[r] = [];
    for (let c = 0; c < cols; c++) {
      const candy = document.createElement("div");
      candy.className = "candy";
      candy.style.backgroundImage = `url(${randomCandy()})`;
      candy.style.animation = "fall 0.4s ease";
      candy.dataset.row = r;
      candy.dataset.col = c;
      candy.onclick = () => selectCandy(candy);
      board.appendChild(candy);
      candies[r][c] = candy;
    }
  }
}

function selectCandy(candy) {
  if (!selected) {
    selected = candy;
    candy.style.outline = "3px solid #66fcf1";
  } else {
    swapCandies(selected, candy);
    selected.style.outline = "none";
    selected = null;
  }
}

function swapCandies(c1, c2) {
  const r1 = +c1.dataset.row, c1p = +c1.dataset.col;
  const r2 = +c2.dataset.row, c2p = +c2.dataset.col;
  const adjacent =
    (r1 === r2 && Math.abs(c1p - c2p) === 1) ||
    (c1p === c2p && Math.abs(r1 - r2) === 1);
  if (!adjacent) return;

  const tmp = c1.style.backgroundImage;
  c1.style.backgroundImage = c2.style.backgroundImage;
  c2.style.backgroundImage = tmp;

  if (!checkMatches()) {
    setTimeout(() => {
      c2.style.backgroundImage = c1.style.backgroundImage;
      c1.style.backgroundImage = tmp;
    }, 200);
  }
}

function checkMatches() {
  let matched = [];
  // horizontal
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols - 2; c++) {
      const img = candies[r][c].style.backgroundImage;
      if (
        img === candies[r][c + 1].style.backgroundImage &&
        img === candies[r][c + 2].style.backgroundImage
      ) matched.push(candies[r][c], candies[r][c + 1], candies[r][c + 2]);
    }
  }
  // vertical
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows - 2; r++) {
      const img = candies[r][c].style.backgroundImage;
      if (
        img === candies[r + 1][c].style.backgroundImage &&
        img === candies[r + 2][c].style.backgroundImage
      ) matched.push(candies[r][c], candies[r + 1][c], candies[r + 2][c]);
    }
  }

  if (matched.length) {
    score += matched.length * 10;
    scoreDisplay.textContent = score;
    matched.forEach(c => crushCandy(c));
    setTimeout(fillEmptySpaces, 350);
    return true;
  }
  return false;
}

function crushCandy(candy) {
  // sparkle effect
  for (let i = 0; i < 6; i++) {
    const s = document.createElement("div");
    s.className = "sparkle";
    s.style.left = candy.offsetLeft + 35 + "px";
    s.style.top = candy.offsetTop + 35 + "px";
    s.style.setProperty("--dx", `${(Math.random() - 0.5) * 120}px`);
    s.style.setProperty("--dy", `${(Math.random() - 0.5) * 120}px`);
    board.appendChild(s);
    setTimeout(() => s.remove(), 600);
  }

  candy.style.transform = "scale(0)";
  setTimeout(() => {
    candy.style.backgroundImage = `url(${randomCandy()})`;
    candy.style.transform = "scale(1)";
  }, 300);
}

function fillEmptySpaces() {
  for (let c = 0; c < cols; c++) {
    for (let r = rows - 1; r >= 0; r--) {
      if (!candies[r][c].style.backgroundImage) {
        candies[r][c].style.backgroundImage = `url(${randomCandy()})`;
      }
    }
  }
  checkMatches();
}

function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = timeLeft;
    if (timeLeft <= 0) endGame();
  }, 1000);
}

function endGame() {
  clearInterval(timer);
  finalScore.textContent = score;
  gameOverScreen.classList.remove("hidden");
}

function restartGame() {
  score = 0;
  timeLeft = 60;
  scoreDisplay.textContent = "0";
  timerDisplay.textContent = "60";
  gameOverScreen.classList.add("hidden");
  createBoard();
  startTimer();
}

createBoard();
startTimer();
