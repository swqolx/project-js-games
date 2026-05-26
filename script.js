
const btnHeader = document.querySelector(".btn-header");
const imgBtnHeader = document.querySelector(".img-btn-header")
btnHeader.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    imgBtnHeader.src = "./img/moon-removebg-preview.png";
    btnHeader.style.backgroundColor = "#b7308e";
})

  // leap year
  const findInput = document.querySelector(".leapyear_input");
  const findAnswerInput = document.querySelector(".leapyear_answer");

  function leapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  }

  if (findInput && findAnswerInput) {
    findInput.addEventListener("input", () => {
      const year = Number(findInput.value);

      if (!year) {
        findAnswerInput.textContent = "";
        return;
      }

      if (leapYear(year)) {
        findAnswerInput.textContent = "you born in leap year :)";
        findAnswerInput.style.color = "darkgreen";
      } else {
        findAnswerInput.textContent = "you born not in leap year :)";
        findAnswerInput.style.color = "hotpink";
      }
    });
  }

  // random number
  const findNumInput = document.querySelector(".randomnum_input");
  const findNumAnswer = document.querySelector(".randomnum_answer");
  const randomNumber = Math.floor(Math.random() * 100) + 1;

  if (findNumInput && findNumAnswer) {
    findNumInput.addEventListener("input", () => {
      const userNumber = Number(findNumInput.value);

      if (!userNumber) {
        findNumAnswer.textContent = "";
        return;
      }

      findNumAnswer.textContent =
        userNumber === randomNumber
          ? "you guess the number! :)"
          : "you did not guess the number :(";
    });
  }

  // calculator
  const getFirstNumber = document.querySelector(".firstnumber");
  const getSecondNumber = document.querySelector(".secondnumber");
  const getOperator = document.querySelectorAll(".operator button");
  const getResult = document.querySelector(".result");
  const getImg = document.querySelector(".img_num");

  let operator = null;

  getOperator.forEach((btn) => {
    btn.addEventListener("click", () => {
      operator = btn.textContent;
      getOperator.forEach((item) => item.classList.remove("active-operator"));
      btn.classList.add("active-operator");
    });
  });

  if (getImg && getFirstNumber && getSecondNumber && getResult) {
    getImg.addEventListener("click", () => {
      const num1 = Number(getFirstNumber.value);
      const num2 = Number(getSecondNumber.value);

      if (!operator) {
        getResult.textContent = "choose";
        return;
      }

      if (operator === "/" && num2 === 0) {
        getResult.textContent = "error";
        return;
      }

      let result;

      switch (operator) {
        case "+":
          result = num1 + num2;
          break;
        case "-":
          result = num1 - num2;
          break;
        case "/":
          result = num1 / num2;
          break;
        case "*":
          result = num1 * num2;
          break;
      }

      getResult.textContent = result;
    });
  }

  // stone scissors paper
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

  // biggest number
  const numberA = document.querySelector("#a");
  const numberB = document.querySelector("#b");
  const numberC = document.querySelector("#c");
  const biggestAnswer = document.querySelector(".span-bigestnum");

  function showBiggestNumber() {

    const numbers = [Number(numberA.value), Number(numberB.value), Number(numberC.value)];

    if (numbers.some((num) => Number.isNaN(num))) {
      biggestAnswer.textContent = "";
      return;
    }

    biggestAnswer.textContent = Math.max(...numbers);
  }

  [numberA, numberB, numberC].forEach((input) => {
    if (input) input.addEventListener("input", showBiggestNumber);
  });

  // scientists
  // scientists
const scientists = [
  { name: "Albert", surname: "Einstein", born: 1879, dead: 1955, id: 1 },
  { name: "Isaac", surname: "Newton", born: 1643, dead: 1727, id: 2 },
  { name: "Galileo", surname: "Galilei", born: 1564, dead: 1642, id: 3 },
  { name: "Marie", surname: "Curie", born: 1867, dead: 1934, id: 4 },
  { name: "Johannes", surname: "Kepler", born: 1571, dead: 1630, id: 5 },
  { name: "Nicolaus", surname: "Copernicus", born: 1473, dead: 1543, id: 6 },
  { name: "Max", surname: "Planck", born: 1858, dead: 1947, id: 7 },
  { name: "Katherine", surname: "Blodgett", born: 1898, dead: 1979, id: 8 },
  { name: "Ada", surname: "Lovelace", born: 1815, dead: 1852, id: 9 },
  { name: "Sarah E.", surname: "Goode", born: 1855, dead: 1905, id: 10 },
  { name: "Lise", surname: "Meitner", born: 1878, dead: 1968, id: 11 },
  { name: "Hanna", surname: "Hammarström", born: 1829, dead: 1909, id: 12 }
];

const scientistImages = {
  1: "./img/scientists/Albert.jpg",
  2: "./img/scientists/Isaac.jpg",
  3: "./img/scientists/Galileo.jpg",
  4: "./img/scientists/MArie.jpg",
  5: "./img/scientists/Johannes.jpg",
  6: "./img/scientists/Nicolaus.jpg",
  7: "./img/scientists/Max Planck.jpg",
  8: "./img/scientists/Blodgett.jpg",
  9: "./img/scientists/Lovelace.jpg",
  10: "./img/scientists/Sarah E..jpg",
  11: "./img/scientists/Lise.jpg",
  12: "./img/scientists/Hammarström.jpg"
};

const scientistsList = document.querySelector(".scientists_list");

let currentScientists = [...scientists];

function renderScientists(list, textType = "full") {
  if (!scientistsList) return;

  scientistsList.innerHTML = "";

  list.forEach((scientist) => {
    const item = document.createElement("li");
    item.className = "scientist-card";

    let text = "";

    if (textType === "full") {
      text = `${scientist.name} ${scientist.surname}`;
    }

    if (textType === "born") {
      text = `${scientist.born}`;
    }

    if (textType === "name") {
      text = `${scientist.name}`;
    }

    if (textType === "surname") {
      text = `${scientist.surname}`;
    }

    if (textType === "life") {
      text = `${scientist.dead - scientist.born} років`;
    }

    item.innerHTML = `
      <img src="${scientistImages[scientist.id]}" alt="${scientist.name} ${scientist.surname}">
      <span>${text}</span>
    `;

    scientistsList.appendChild(item);
  });
}

renderScientists(currentScientists, "full");

const btn1 = document.querySelector(".btn1");
const btn2 = document.querySelector(".btn2");
const btn3 = document.querySelector(".btn3");
const btn4 = document.querySelector(".btn4");
const btn5 = document.querySelector(".btn5");
const btn6 = document.querySelector(".btn6");
const btn7 = document.querySelector(".btn7");
const btn8 = document.querySelector(".btn8");
const btn9 = document.querySelector(".btn9");

// Рік народження Albert Einstein
if (btn1) {
  btn1.addEventListener("click", () => {
    const albert = scientists.find((item) => item.surname === "Einstein");
    renderScientists([albert], "born");
  });
}

// Хто народився у 19 столітті
if (btn2) {
  btn2.addEventListener("click", () => {
    const result = scientists.filter(
      (item) => item.born >= 1801 && item.born <= 1900
    );

    renderScientists(result, "name");
  });
}

// Видалити всіх вчених, ім’я яких починається на A
if (btn3) {
  btn3.addEventListener("click", () => {
    const result = scientists.filter((item) => !item.name.startsWith("A"));
    renderScientists(result, "name");
  });
}

// Прізвища на C
if (btn4) {
  btn4.addEventListener("click", () => {
    const result = scientists.filter((item) => item.surname.startsWith("C"));
    renderScientists(result, "surname");
  });
}

// Сортувати за алфавітом
if (btn5) {
  btn5.addEventListener("click", () => {
    const result = [...scientists].sort((a, b) =>
      a.name.localeCompare(b.name)
    );

    renderScientists(result, "name");
  });
}

// Сортувати за кількістю прожитих років
if (btn6) {
  btn6.addEventListener("click", () => {
    const result = [...scientists].sort(
      (a, b) => b.dead - b.born - (a.dead - a.born)
    );

    renderScientists(result, "life");
  });
}

// В кого співпадають перші літери імені і прізвища
if (btn7) {
  btn7.addEventListener("click", () => {
    const result = scientists.filter(
      (item) => item.name[0].toLowerCase() === item.surname[0].toLowerCase()
    );

    renderScientists(result, "name");
  });
}

// Хто прожив найдовше і найменше
if (btn8) {
  btn8.addEventListener("click", () => {
    const sorted = [...scientists].sort(
      (a, b) => b.dead - b.born - (a.dead - a.born)
    );

    const longest = sorted[0];
    const shortest = sorted[sorted.length - 1];

    renderScientists([longest, shortest], "life");
  });
}

// Хто народився найпізніше
if (btn9) {
  btn9.addEventListener("click", () => {
    const latest = [...scientists].sort((a, b) => b.born - a.born)[0];

    renderScientists([latest], "born");
  });
}
  // modal
  const modal = document.getElementById("mainModal");
  const closeBtn = document.querySelector(".close");
  const saveBtn = document.querySelector(".modal-btn");
  const input = document.querySelector(".input-header");
  const userName = document.querySelector(".span-header");

  if (modal && input) {
    modal.style.display = "flex";
    input.focus();
  }

  if (closeBtn && modal) {
    closeBtn.addEventListener("click", () => {
      modal.style.display = "none";
    });
  }

  if (saveBtn && input && modal) {
    saveBtn.addEventListener("click", () => {
      const value = input.value.trim();

      if (value === "") {
        alert("Enter your name");
        return;
      }

      localStorage.setItem("username", value);

      if (userName) {
        userName.textContent = value;
      }

      modal.style.display = "none";
    });
  }





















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





const leftDogBtn = document.querySelector(".team-arrows-li1 button");
const rightDogBtn = document.querySelector(".team-arrows-li2 button");

const dogImages = document.querySelectorAll(".team-imgs-position");
const dogNames = document.querySelectorAll(".dog-name");
const dogJobs = document.querySelectorAll(".team-job");
const dogDots = document.querySelectorAll(".team-order");

let currentDogIndex = 0;

function showDog(index) {
  dogImages.forEach((dog) => {
    dog.style.display = "none";
  });

  dogNames.forEach((name) => {
    name.style.display = "none";
  });

  dogJobs.forEach((job) => {
    job.style.display = "none";
  });

  dogDots.forEach((dot) => {
    dot.style.backgroundColor = "#D9D9D9";
  });

  dogImages[index].style.display = "block";
  dogNames[index].style.display = "block";
  dogJobs[index].style.display = "block";
  dogDots[index].style.backgroundColor = "#b7308e";
}

rightDogBtn.addEventListener("click", () => {
  currentDogIndex += 1;

  if (currentDogIndex >= dogImages.length) {
    currentDogIndex = 0;
  }

  showDog(currentDogIndex);
});

leftDogBtn.addEventListener("click", () => {
  currentDogIndex -= 1;

  if (currentDogIndex < 0) {
    currentDogIndex = dogImages.length - 1;
  }

  showDog(currentDogIndex);
});

dogDots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    currentDogIndex = index;
    showDog(currentDogIndex);
  });
});

showDog(currentDogIndex);


