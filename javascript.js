// -----------------------
// Global scores
// -----------------------
let humanScore = 0;
let computerScore = 0;

// -----------------------
// DOM references
// -----------------------
const buttons = document.querySelectorAll("button");
const resultDiv = document.querySelector("#result");
const scoreDiv = document.querySelector("#score");

// -----------------------
// Event listeners
// -----------------------
buttons.forEach((button) => button.addEventListener("click", playRound));

// -----------------------
// Main game logic
// -----------------------
function playRound(event) {
  const humanChoice = event.target.id; // get human choice from button clicked
  const computerChoice = getComputerChoice(); // randomly generate computer choice

  // Determine outcome
  if (humanChoice === computerChoice) {
    resultDiv.textContent = `It's a tie! You both chose ${humanChoice}.`;
  } else if (isHumanWinner(humanChoice, computerChoice)) {
    humanScore++;
    resultDiv.textContent = `You win! ${humanChoice} beats ${computerChoice}.`;
  } else {
    computerScore++;
    resultDiv.textContent = `You lose! ${computerChoice} beats ${humanChoice}.`;
  }

  updateScore();

  // Check for game-over
  if (humanScore === 5 || computerScore === 5) {
    if (humanScore === 5) {
      resultDiv.textContent = "🎉 You won the game!";
    } else {
      resultDiv.textContent = "💻 Computer won the game!";
    }
    resetGame();
  }
}

// -----------------------
// Helper functions
// -----------------------
function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  const randomIndex = Math.floor(Math.random() * 3);
  return choices[randomIndex];
}

function isHumanWinner(human, computer) {
  return (
    (human === "rock" && computer === "scissors") ||
    (human === "paper" && computer === "rock") ||
    (human === "scissors" && computer === "paper")
  );
}

function updateScore() {
  scoreDiv.textContent = `You: ${humanScore} | Computer: ${computerScore}`;
}

function resetGame() {
  humanScore = 0;
  computerScore = 0;
  updateScore();
}
