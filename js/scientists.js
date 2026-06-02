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

    renderScientists(result, "full");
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
  
