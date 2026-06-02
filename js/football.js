const fieldBG = document.querySelector(".football-field");
const ball = document.querySelector(".football-ball");

fieldBG.addEventListener("click", (event) => {
  // 1. Отримуємо поточні координати та розміри поля на екрані
  const fieldRect = fieldBG.getBoundingClientRect();

  // 2. Рахуємо внутрішні розміри поля (без урахування товщини рамки)
  const borderWidth = fieldBG.clientLeft; // Товщина лівої рамки
  const borderHeight = fieldBG.clientTop; // Товщина верхньої рамки

  // 3. Рахуємо точні координати кліку ВІДНОСНО внутрішнього краю поля
  let clickX = event.clientX - fieldRect.left - borderWidth;
  let clickY = event.clientY - fieldRect.top - borderHeight;

  // 4. Отримуємо поточні розміри м'яча (працює для будь-якого розміру)
  const ballWidth = ball.offsetWidth;
  const ballHeight = ball.offsetHeight;

  // 5. Центруємо м'яч по точці кліку
  let ballLeft = clickX - ballWidth / 2;
  let ballTop = clickY - ballHeight / 2;

  // 6. Обмеження: м'яч не повинен вилітати за лівий та верхній краї
  if (ballLeft < 0) ballLeft = 0;
  if (ballTop < 0) ballTop = 0;

  // 7. Обмеження: м'яч не повинен вилітати за правий та нижній краї
  const maxLeft = fieldBG.clientWidth - ballWidth;
  const maxTop = fieldBG.clientHeight - ballHeight;

  if (ballLeft > maxLeft) ballLeft = maxLeft;
  if (ballTop > maxTop) ballTop = maxTop;

  // 8. Записуємо нові координати м'яча
  ball.style.left = ballLeft + "px";
  ball.style.top = ballTop + "px";
});
