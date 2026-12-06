// Select the buttons
const rock = document.querySelector(".rock");
const paper = document.querySelector(".paper");
const scissor = document.querySelector(".scissor");

// Select the output elements
const playerChoice = document.querySelector(".player-choice");
const computerChoice = document.querySelector(".computer-choice");
const result = document.querySelector(".result");

// Function to play the game
function playGame(userChoice) {
    // Computer chooses randomly
    const choices = ["Rock", "Paper", "Scissors"];
    const computerChoiceValue =
        choices[Math.floor(Math.random() * choices.length)];

    // Display the choices
    playerChoice.textContent = "Your Choice: " + userChoice;
    computerChoice.textContent = "Computer Choice: " + computerChoiceValue;

    // Check the winner
    if (userChoice === computerChoiceValue) {
        result.textContent = "Result: It's a Draw! 🤝";
    }
    else if (
        (userChoice === "Rock" && computerChoiceValue === "Scissors") ||
        (userChoice === "Paper" && computerChoiceValue === "Rock") ||
        (userChoice === "Scissors" && computerChoiceValue === "Paper")
    ) {
        result.textContent = "Result: You Win! 🎉";
    }
    else {
        result.textContent = "Result: Computer Wins! 🤖";
    }
}

// Add click events to the buttons
rock.addEventListener("click", function () {
    playGame("Rock");
});

paper.addEventListener("click", function () {
    playGame("Paper");
});

scissor.addEventListener("click", function () {
    playGame("Scissors");
});