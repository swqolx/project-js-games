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
