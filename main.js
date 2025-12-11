


function getComputerChoice(){
    let randomNumber = Math.random()
    console.log(randomNumber)
    let computerChoice;

    if(randomNumber < 0.3) {
        computerChoice = "rock";
    }
    else if(randomNumber >= 0.3 && randomNumber < 0.6) {
        computerChoice = "paper";
    }
    else if(randomNumber >= 0.6) {
        computerChoice = "scissors";
    }

    return computerChoice
}


function getHumanChoice(){
    let userInput = prompt("Rock, Paper, or Scissors?");
    userInput = userInput.toLowerCase();

    while(userInput != "rock" && userInput != "paper" && userInput != "scissors") {
        console.log("Invalid input");
        userInput = prompt("Rock, Paper, or Scissors?").toLowerCase();
    }

    return userInput;

}






function playGame(){
    let humanScore = 0;
    let computerScore = 0;


    function playRound(humanChoice,computerChoice) {
        humanChoice = humanChoice.toLowerCase();
        let result;

        if(humanChoice == computerChoice) {
            result = "tie";
            console.log("You tied!");
        
        }
        // win condition
        else if((humanChoice == "paper" && computerChoice == "rock") || (humanChoice == "rock" && computerChoice == "scissors") || (humanChoice =="scissors" && computerChoice == "paper")) {
            result = "win";
            console.log("You Win!");
            humanScore += 1;
        }

        else {
            result = "lose";
            console.log("You lose!");
            computerScore += 1;
        }
    }

    for(let i = 0; i < 5; i++) {
        let humanSelection = getHumanChoice();
        let computerSelection = getComputerChoice();

        playRound(humanSelection, computerSelection);
    }

    console.log(`Your Score: ${humanScore}`);
    console.log(`Computer Score: ${computerScore}`);
}

playGame();