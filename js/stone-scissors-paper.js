const buttonsGame = document.querySelectorAll(".stone, .scissors, .paper");
  const resultOfGame = document.querySelector(".result_game");
  const computerWins = document.querySelector(".computer");
  const usersWins = document.querySelector(".user");

  const allAnswers = ["stone", "scissors", "paper"];
  let counterUser = 0;
  let counterComputer = 0;

  function getComputerChoice() {
    return allAnswers[Math.floor(Math.random() * allAnswers.length)];
  }

  function checkWinner(userChoice, computerChoice) {
    if (userChoice === computerChoice) return "draw";

    if (
      (userChoice === "stone" && computerChoice === "scissors") ||
      (userChoice === "scissors" && computerChoice === "paper") ||
      (userChoice === "paper" && computerChoice === "stone")
    ) {
      return "user";
    }

    return "computer";
  }

  buttonsGame.forEach((btn) => {
    btn.addEventListener("click", () => {
      const userChoice = btn.classList.contains("stone")
        ? "stone"
        : btn.classList.contains("scissors")
        ? "scissors"
        : "paper";

      const computerChoice = getComputerChoice();
      const winner = checkWinner(userChoice, computerChoice);

      if (winner === "draw") {
        resultOfGame.textContent = `draw, computer chose ${computerChoice}`;
      }

      if (winner === "user") {
        counterUser += 1;
        usersWins.textContent = counterUser;
        resultOfGame.textContent = `you win! computer chose ${computerChoice}`;
      }

      if (winner === "computer") {
        counterComputer += 1;
        computerWins.textContent = counterComputer;
        resultOfGame.textContent = `you lose! computer chose ${computerChoice}`;
      }
    });
  });
