const inputTime = document.querySelector(".time-input")
const resultTime = document.querySelector(".time-result")

inputTime.addEventListener("input", ()=>{
const inputValue = inputTime.value
console.log(timeResult(inputValue));

if(timeResult(inputValue) === false){
    alert("enter number")
     return
}
const minutesToDays = parseInt(inputValue / 1440)
const remainingMinutes = inputValue%1440
// console.log(remainingMinutes);

console.log(`Days:${minutesToDays}`);

const minutesToHours = parseInt(remainingMinutes / 60)
const MinutesToMinutes = remainingMinutes % 60
console.log(`Hours: ${minutesToHours}`);
console.log(`Minutes:${MinutesToMinutes}`);

resultTime.textContent = `Days:${minutesToDays}  Hours: ${minutesToHours}  Minutes:${MinutesToMinutes}`
})

function timeResult(inputValue){
    return !isNaN(inputValue) 
}
