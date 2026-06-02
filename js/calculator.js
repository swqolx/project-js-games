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