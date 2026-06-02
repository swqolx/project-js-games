const dinoGame = document.querySelector(".dino-game");
const dinoBlock = document.querySelector(".dino-obstacle");
const dinosaurStartButton = document.querySelector(".dino-btn");
const dinosaurUnit = document.querySelector(".dino-characket");

let play = false;
let canJump = true;
let gameLoop = null;

function startDinoGame() {
  play = true;
  canJump = true;

  dinoGame.classList.add("playing");
  dinosaurStartButton.textContent = "Гра йде...";
  dinosaurStartButton.disabled = true;

  gameLoop = setInterval(checkDinoCollision, 50);
}

function stopDinoGame() {
  play = false;

  dinoGame.classList.remove("playing");
  dinosaurStartButton.textContent = "Грати ще раз";
  dinosaurStartButton.disabled = false;

  clearInterval(gameLoop);

  alert("GAME OVER");
}

function jumpDino() {
  if (!play || !canJump) return;

  canJump = false;
  dinosaurUnit.classList.add("dino-jump");

  setTimeout(() => {
    dinosaurUnit.classList.remove("dino-jump");
    canJump = true;
  }, 600);
}

function checkDinoCollision() {
  const dinoRect = dinosaurUnit.getBoundingClientRect();
  const obstacleRect = dinoBlock.getBoundingClientRect();

  const isCollision =
    dinoRect.left < obstacleRect.right &&
    dinoRect.right > obstacleRect.left &&
    dinoRect.top < obstacleRect.bottom &&
    dinoRect.bottom > obstacleRect.top;

  if (isCollision) {
    stopDinoGame();
  }
}

dinosaurStartButton.addEventListener("click", startDinoGame);

document.addEventListener("keydown", (event) => {
  if (event.code === "Space" || event.code === "ArrowUp") {
    event.preventDefault();
    jumpDino();
  }
});
