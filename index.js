let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    let choice = Math.random()*3;
    if (choice < 1) {
        return "rock";
    } else if (choice < 2) {
        return "paper";
    } else {
        return "scissors";
    }
}

function playRound(humanChoice, computerChoice) {
    if (humanChoice == "rock") {
        if (computerChoice == "rock") {
            console.log("It's a tie!");
        } else if (computerChoice == "paper") {
            increaseComputerScore();
        } else {
            increaseHumanScore();
        }
    } else if (humanChoice == "paper") {
        if (computerChoice == "rock") {
            increaseHumanScore();
        } else if (computerChoice == "paper") {
            console.log("It's a tie!");
        } else {
            increaseComputerScore();
        }
    } else if (humanChoice == "scissors") {
        if (computerChoice == "rock") {
            increaseComputerScore();
        } else if (computerChoice == "paper") {
            increaseHumanScore();
        } else {
            console.log("It's a tie!");
        }
    } else {
        console.log("How did we get here...?");
    }
}

const rock = document.createElement("button");
const paper = document.createElement("button");
const scissors = document.createElement("button");

rock.addEventListener("click", function(){
    playRound("rock", getComputerChoice());
});

paper.addEventListener("click", function(){
    playRound("paper", getComputerChoice());
});

scissors.addEventListener("click", function(){
    playRound("scissors", getComputerChoice());
});

rock.innerText = "Rock";
paper.innerText = "Paper";
scissors.innerText = "Scissors";

const buttonPage = document.createElement("div");

buttonPage.appendChild(rock);
buttonPage.appendChild(paper);
buttonPage.appendChild(scissors);

document.body.appendChild(buttonPage);

const resultsPage = document.createElement("div");
const humanText = document.createElement("p");
humanText.textContent = "Human Score: "+humanScore;
const computerText = document.createElement("p");
computerText.textContent = "Computer Score: "+computerScore;

function increaseHumanScore() {
    humanScore++;
    humanText.textContent = "Human Score: "+humanScore;

    if(humanScore>4) {
        displayWinScreen();
    }
}

function increaseComputerScore() {
    computerScore++;
    computerText.textContent = "Computer Score: "+computerScore;

    if(computerScore>4) {
        displayLoseScreen();
    }
}

function resetHumanScore() {
    humanScore = 0;
    humanText.textContent = "Human Score: "+humanScore;
}

function resetComputerScore() {
    computerScore = 0;
    computerText.textContent = "Computer Score: "+computerScore;
}


function displayWinScreen() {
    alert("You Win!");

    resetHumanScore();
    resetComputerScore();
}

function displayLoseScreen() {
    alert("The Computer Wins!");

    resetHumanScore();
    resetComputerScore();
}

resultsPage.appendChild(humanText);
resultsPage.appendChild(computerText);

document.body.appendChild(resultsPage);

/*
function playGame() {
    for(let i = 0; i < 5; i++) {
        playRound(getHumanChoice(), getComputerChoice());
    }
    console.log("Game Over!");
    console.log("Your Score: "+humanScore);
    console.log("Computer Score: "+computerScore);
}

playGame();
*/