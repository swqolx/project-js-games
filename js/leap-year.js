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