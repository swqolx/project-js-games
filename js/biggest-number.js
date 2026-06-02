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