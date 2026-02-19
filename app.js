const BOARD_SIZE = 9;
const GAME_DURATION_SECONDS = 30;
const TILE_SWITCH_MS = 700;
const BEST_SCORE_KEY = "cursor_reflex_best_score";

const boardEl = document.getElementById("board");
const scoreEl = document.getElementById("score");
const timeLeftEl = document.getElementById("time-left");
const bestScoreEl = document.getElementById("best-score");
const messageEl = document.getElementById("message");
const startButton = document.getElementById("start-button");
const restartButton = document.getElementById("restart-button");

const state = {
  isRunning: false,
  score: 0,
  timeLeft: GAME_DURATION_SECONDS,
  activeTileIndex: null,
  bestScore: Number.parseInt(localStorage.getItem(BEST_SCORE_KEY) || "0", 10) || 0,
  moveTimerId: null,
  countdownTimerId: null,
};

const tiles = [];

function setMessage(text, isWarn = false) {
  messageEl.textContent = text;
  messageEl.classList.toggle("message--warn", isWarn);
}

function updateStats() {
  scoreEl.textContent = String(state.score);
  timeLeftEl.textContent = String(state.timeLeft);
  bestScoreEl.textContent = String(state.bestScore);
}

function clearTimers() {
  if (state.moveTimerId !== null) {
    window.clearInterval(state.moveTimerId);
    state.moveTimerId = null;
  }
  if (state.countdownTimerId !== null) {
    window.clearInterval(state.countdownTimerId);
    state.countdownTimerId = null;
  }
}

function setActiveTile(index) {
  if (state.activeTileIndex !== null) {
    tiles[state.activeTileIndex].classList.remove("active");
  }
  state.activeTileIndex = index;
  if (index !== null) {
    tiles[index].classList.add("active");
  }
}

function pickNewTile() {
  let nextIndex = Math.floor(Math.random() * BOARD_SIZE);
  if (state.activeTileIndex !== null && BOARD_SIZE > 1) {
    while (nextIndex === state.activeTileIndex) {
      nextIndex = Math.floor(Math.random() * BOARD_SIZE);
    }
  }
  setActiveTile(nextIndex);
}

function finishGame() {
  state.isRunning = false;
  clearTimers();
  setActiveTile(null);
  startButton.disabled = false;
  restartButton.disabled = false;

  const hadNewBest = state.score > state.bestScore;
  if (hadNewBest) {
    state.bestScore = state.score;
    localStorage.setItem(BEST_SCORE_KEY, String(state.bestScore));
  }

  updateStats();
  setMessage(
    hadNewBest
      ? `Time is up! New best score: ${state.score}.`
      : `Time is up! Final score: ${state.score}.`,
    false
  );
}

function startGame() {
  clearTimers();
  state.isRunning = true;
  state.score = 0;
  state.timeLeft = GAME_DURATION_SECONDS;
  startButton.disabled = true;
  restartButton.disabled = false;
  updateStats();
  setMessage("Game started. Hit the green tile!", false);
  pickNewTile();

  state.moveTimerId = window.setInterval(() => {
    pickNewTile();
  }, TILE_SWITCH_MS);

  state.countdownTimerId = window.setInterval(() => {
    state.timeLeft -= 1;
    updateStats();
    if (state.timeLeft <= 0) {
      finishGame();
    }
  }, 1000);
}

function tryHitTile(index) {
  if (!state.isRunning) {
    return;
  }

  if (index === state.activeTileIndex) {
    state.score += 1;
    updateStats();
    pickNewTile();
  } else {
    setMessage("Missed it. Hit the highlighted tile.", true);
  }
}

function initBoard() {
  for (let i = 0; i < BOARD_SIZE; i += 1) {
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "tile";
    tile.textContent = String(i + 1);
    tile.setAttribute("data-index", String(i));
    tile.setAttribute("aria-label", `Tile ${i + 1}`);
    tile.addEventListener("click", () => {
      tryHitTile(i);
    });
    boardEl.appendChild(tile);
    tiles.push(tile);
  }
}

function addKeyboardControls() {
  document.addEventListener("keydown", (event) => {
    if (!state.isRunning) {
      return;
    }
    const number = Number.parseInt(event.key, 10);
    if (!Number.isNaN(number) && number >= 1 && number <= BOARD_SIZE) {
      tryHitTile(number - 1);
    }
  });
}

function init() {
  initBoard();
  addKeyboardControls();
  updateStats();
  setMessage("Press Start to play. You can also use keys 1-9.", false);
  startButton.addEventListener("click", startGame);
  restartButton.addEventListener("click", startGame);
}

init();
