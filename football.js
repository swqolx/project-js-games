// const footballField = document.querySelector(".football-field");
// const footballBall = document.querySelector(".football-ball");

// let ballRotation = 0;

// footballField.addEventListener("mousemove", (event) => {
//   const fieldRect = footballField.getBoundingClientRect();
//   const ballSize = footballBall.offsetWidth;

//   let x = event.clientX - fieldRect.left - ballSize / 2;
//   let y = event.clientY - fieldRect.top - ballSize / 2;

//   const maxX = footballField.clientWidth - ballSize;
//   const maxY = footballField.clientHeight - ballSize;

//   if (x < 0) x = 0;
//   if (y < 0) y = 0;
//   if (x > maxX) x = maxX;
//   if (y > maxY) y = maxY;

//   ballRotation += 180;

//   footballBall.style.left = `${x}px`;
//   footballBall.style.top = `${y}px`;

// });


const fieldBG = document.querySelector(".football-field")
const ball = document.querySelector(".football-ball")

fieldBG.addEventListener("click" , event=>{
    let x = event.clientX - 40 -2
    let y = event.clientY - 40 -2
    console.log(x,y);
    ball.style.left = x + "px"
    ball.style.top = y + "px"
})