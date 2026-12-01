function getComputerChoice() {
    // get random number between 1 to 3
    const num = Math.floor(Math.random() * (3)) + 1;
    switch (num) {
        case 1:
            return "rock";
        case 2:
            return "paper";
        case 3:
            return "scissors";
        default:
            console.log("error in computer choice");
    }
}

let humanScore = 0;
let computerScore = 0;
let roundCount = 0;
let winnerMessage = "";
const humanScoreDisp = document.querySelector("#human-score");
const computerScoreDisp = document.querySelector("#computer-score");
const result = document.querySelector("#results");
const replay = document.querySelector("#replay");
const computerChoiceDisp = document.querySelector("#computer-choice");
const userChoiceDisp = document.querySelector("#user-choice");

function playRound(humanChoice, computerChoice) {
    let roundResult = "";
    computerChoiceDisp.textContent = capitalize(computerChoice);
    userChoiceDisp.textContent = capitalize(humanChoice);
    // player win
    if (
        (humanChoice === "rock" && computerChoice === "scissors") || 
        (humanChoice === "paper" && computerChoice === "rock") || 
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        roundResult = `You win! ${humanChoice} beats ${computerChoice}`;
        // increment player score
        humanScore++;
        humanScoreDisp.textContent = humanScore;
    }
    // player loss
    else if (
        (humanChoice === "rock" && computerChoice === "paper") ||
        (humanChoice === "paper" && computerChoice === "scissors") ||
        (humanChoice === "scissors" && computerChoice === "rock")
    ) {
        roundResult = `You lose! ${computerChoice} beats ${humanChoice}`;
        // increment the computer score
        computerScore++;
        computerScoreDisp.textContent = computerScore;
    }
    // cases for tie 
    else if (humanChoice === computerChoice) {
        // log the tie message
        roundResult = `It is a tie! ${humanChoice} against ${computerChoice}`;
    }

    if (humanScore === 5) {
        winnerMessage = "Congratulations! You won the game!";
        result.style.color = "green";
        endGame();
    } else if (computerScore === 5) {
        winnerMessage = "Game Over! The computer won!";
        result.style.color = "red";
        endGame();
    }

    roundCount++;
    result.textContent = `
        Round: ${roundCount}
        ${roundResult}
        ${winnerMessage}
    `;

    function capitalize(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }

    function endGame() {
        choices.forEach((choice) => {
            choice.disabled = true;
        });
        replay.style.display = "block";
    }

}

const choices = document.querySelectorAll(".choice")
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        playRound(choice.textContent.toLowerCase(), getComputerChoice())
    });
});

replay.addEventListener("click", () => {
    location.reload();
});