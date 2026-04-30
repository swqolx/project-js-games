//-------> leap year

const findInput = document.querySelector(".leapyear_input")
const findAnswerInput = document.querySelector(".leapyear_answer")
findInput.addEventListener("input", event => {
    if(leapYear(findInput.value)){
        findAnswerInput.textContent = "you born in leap year:)"
        findAnswerInput.style.color = "darkgreen"

    }else{
        findAnswerInput.textContent = "you born not in leap year:)"
         findAnswerInput.style.color = "hotpink"
    }
})

function leapYear(year){
    return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0
}

//-----> random number 


const findNumInput = document.querySelector(".randomnum_input")
const findNumAnswer = document.querySelector(".randomnum_answer")

findNumInput.addEventListener("input", event =>{
    if(guesTheNumber(findNumInput.value)){
        findNumAnswer.textContent = "you gues the number!:)"
    }else{
        findNumAnswer.textContent = "you not gues the number!:("
    }
})
 const randomNumber = Math.floor(Math.random() * 100) + 1
console.log(randomNumber);

function guesTheNumber(num){
    return Number(num) === randomNumber
}


//-------> Canculator

const getFirstNumber = document.querySelector(".firstnumber")
const getSecondNumber = document.querySelector(".secondnumber")
const getOperator = document.querySelectorAll(".operator button")
const getResult = document.querySelector(".result")
const getImg = document.querySelector(".img_num")
 
let operator = null 

getOperator.forEach(btn=>{
    btn.addEventListener("click", ()=>{
       operator = btn.textContent
       console.log("operator:", operator)
    })
})

getImg.addEventListener("click", ()=>{
const num1 = Number(getFirstNumber.value)
const num2 = Number(getSecondNumber.value)
let result
switch(operator){
    case "+":
       result = num1 + num2
        break

        case "-":
           result = num1 - num2
            break

            case"/":
           result = num1 / num2
            break

            case"*":
           result = num1 * num2
            break
    default:
        result="chose operator"
}
getResult.textContent = result
})


//game stone - scissers - paper

const getStoneBtn = document.querySelector(".stone")
const getScissorsBtn = document.querySelector(".scissors")
const getPaperBtn = document.querySelector(".paper")
const resultOfGame = document.querySelector(".result_game")
const computerAnswer = document.querySelector(".computer_answer")
const computerWins = document.querySelector(".computer")
const usersWins = document.querySelector(".user")
 
 const allAnswers = ["stone","scissors","paper"]

function randomAnswer(answer){
    const computerChoise = Math.floor(Math.random()*3)
    const computerAnswer = allAnswers[computerChoise]
   return computerAnswer
    
}

let counterUser = 0
let counterComputer = 0

getStoneBtn.addEventListener("click" , event =>{
const computerChoise = randomAnswer()
console.log(computerChoise);
const userChoise = allAnswers[0]
if(computerChoise === allAnswers[2] ){
    resultOfGame.textContent = "you lose!:("
    counterComputer+=1
    computerWins.innerHTML = counterComputer

}if(computerChoise === allAnswers[1]){
     resultOfGame.textContent = "you win!:)"
     counterUser+=1
    usersWins.innerHTML = counterUser
}
if(computerChoise === allAnswers[0]){
    resultOfGame.textContent = "draw"
}
})
getScissorsBtn.addEventListener("click", event =>{
const computerChoise = randomAnswer()
console.log(computerChoise);
const userChoise = allAnswers[1]
if(computerChoise === allAnswers[0]){
     resultOfGame.textContent = "you lose!:("
        counterComputer+=1
    computerWins.innerHTML = counterComputer
      
}if(computerChoise === allAnswers[2]){
     resultOfGame.textContent = "you win!:)"
          counterUser+=1
    usersWins.innerHTML = counterUser
}if(computerChoise === allAnswers[1]){
      resultOfGame.textContent = "draw"

}
})
getPaperBtn.addEventListener("click", event=>{
const computerChoise = randomAnswer()
console.log(computerChoise);
const userChoise = allAnswers[2]
if(computerChoise=== allAnswers[2]){
      resultOfGame.textContent = "draw"
}if(computerChoise === allAnswers[0]){
    resultOfGame.textContent = "you win!:)"
         counterUser+=1
    usersWins.innerHTML = counterUser
}if (computerChoise === allAnswers[1]) {
    resultOfGame.textContent = "you lose!:("
       counterComputer+=1
    computerWins.innerHTML = counterComputer
}
})