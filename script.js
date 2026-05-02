let score = 0;

function startGame() {

    document.getElementById("welcome-screen")
        .classList.remove("active");

    document.getElementById("game-screen")
        .classList.add("active");
}

function playGame(playerChoice) {

    let choices = ["Rock", "Paper", "Scissors"];

    let emojis = {
        Rock: "✊",
        Paper: "✋",
        Scissors: "✌️"
    };

    let randomIndex = Math.floor(Math.random() * 3);

    let computerChoice = choices[randomIndex];

    document.getElementById("player-choice").innerText =
        emojis[playerChoice];

    document.getElementById("computer-choice").innerText =
        emojis[computerChoice];

    let result = "";

    // Draw
    if (playerChoice === computerChoice) {
        result = "🤝 DRAW";
    }

    // Win
    else if (
        (playerChoice === "Rock" && computerChoice === "Scissors") ||
        (playerChoice === "Paper" && computerChoice === "Rock") ||
        (playerChoice === "Scissors" && computerChoice === "Paper")
    ) {

        result = "✅ YOU WIN";
        score++;
    }

    // Lose
    else {
        result = "❌ YOU LOSE";
    }

    document.getElementById("result").innerText = result;

    document.getElementById("score").innerText = score;
}