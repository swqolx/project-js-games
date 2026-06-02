// 1. Находим все элементы на странице по их именам
const modal = document.getElementById("mainModal");
const closeBtn = document.querySelector(".close");
const saveBtn = document.querySelector(".modal-btn");
const input = document.querySelector(".input-header");
const userName = document.querySelector(".span-header");

// 2. Если модальное окно и поле ввода есть — показываем окно и ставим туда курсор
if (modal && input) {
  modal.style.display = "flex";
  input.focus();
}

// 3. Функция для закрытия окна (просто прячет его)
function closeModal() {
  modal.style.display = "none";
}

// 4. Если кнопка закрытия существует, то при клике на неё прячем окно
if (closeBtn && modal) {
  closeBtn.addEventListener("click", closeModal);
}

// 5. Функция, которая срабатывает при нажатии на "Сохранить"
function saveName() {
  var value = input.value.trim(); // Берем текст из поля и убираем пробелы по бокам

  if (value === "") {
    alert("Enter your name"); // Если пусто — ругаемся и останавливаем код
    return;
  }

  localStorage.setItem("username", value); // Сохраняем имя в память браузера

  if (userName) {
    userName.textContent = value; // Меняем текст на странице на наше имя
  }

  modal.style.display = "none"; // Прячем окно, так как имя сохранено
}

// 6. Если кнопка сохранения существует, то при клике на неё запускаем функцию выше
if (saveBtn && input && modal) {
  saveBtn.addEventListener("click", saveName);
}
