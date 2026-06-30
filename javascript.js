let userScore = 0;
let compScore = 0;

let choices = document.querySelectorAll(`[data-selection="choice"]`);
let userScoreDisplay = document.getElementById("userScore");
let compScoreDisplay = document.getElementById("compScore");
let result = document.getElementById("result");

const compFunc = () => {
     const compChoice = ["rock", "paper", "scissor"];    //Computer Choice Display
     const rand = Math.floor(Math.random() * 3);
     return compChoice[rand];
};

const drawGame = () => {
     result.innerText = "It's a draw!";
};

const showWinner = (userWin) => {
     if (userWin === true) {
          result.innerText = "You Win!";
          userScore++;
          userScoreDisplay.textContent = userScore;
     } else {
          result.innerText = "Computer Win!";
          compScore++;
          compScoreDisplay.textContent = compScore;
     }
};

const playGame = (userChoice) => {
     let compChoice = compFunc();
     compChoose.innerText = compChoice;

     if (userChoice === compChoice) {
          drawGame();
     }
     else {
          let userWin = true;                                 // userWin = compChoice === "paper" ? false : true;      //comp. scissor me user jeeetega toh true usko diya hai 
          if (userChoice === "rock" && compChoice === "scissor") {
               userWin = true;                // userWin = compChoice === "paper" ? false : true;
          } else if (userChoice === "paper" && compChoice === "rock") {
               userWin = true;                   // userWin = compChoice === "scissor" ? false : true;   
          } else if (userChoice === "scissor" && compChoice === "paper") {
               userWin = true;                  // userWin = compChoice === "rock" ? false : true;
          } else {
               userWin = false;
          }
          showWinner(userWin);
     }
};

choices.forEach((choice) => {              //har choice ko selct kiya 
     choice.addEventListener("click", () => {
          let userChoice = choice.id;
          youChoose.innerText = userChoice;
          playGame(userChoice);
     });
});




