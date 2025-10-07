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

function getHumanChoice() {
    let choice = prompt("Enter Rock, Paper, Or Scissors.").toLowerCase();
    return choice;
}

function playRound(humanChoice, computerChoice) {
    if (humanChoice == "rock") {
        if (computerChoice == "rock") {
            console.log("It's a tie!");
        } else if (computerChoice == "paper") {
            console.log("You lose, Paper beats rock!");
            computerScore++;
        } else {
            console.log("You win, Rock beats scissors!");
            humanScore++;
        }
    } else if (humanChoice == "paper") {
        if (computerChoice == "rock") {
            console.log("You win, Paper beats rock!");
            humanScore++;
        } else if (computerChoice == "paper") {
            console.log("It's a tie!");
        } else {
            console.log("You lose, Scissors beats paper!")
            computerScore++;
        }
    } else if (humanChoice == "scissors") {
        if (computerChoice == "rock") {
            console.log("You lose, Rock beats scissors!");
            computerScore++;
        } else if (computerChoice == "paper") {
            console.log("You win, Scissors beats paper!");
            humanScore++;
        } else {
            console.log("It's a tie!");
        }
    } else {
        console.log("How did we get here...?");
    }
}

function playGame() {
    for(let i = 0; i < 5; i++) {
        playRound(getHumanChoice(), getComputerChoice());
    }
    console.log("Game Over!");
    console.log("Your Score: "+humanScore);
    console.log("Computer Score: "+computerScore);
}

playGame();