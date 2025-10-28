let gameResult = document.getElementById("gameResult");
let userInput = document.getElementById("userInput");
let randomNumber = Math.ceil(Math.random() * 100);

function checkGuess() {
    let userInputNumber = parseInt(userInput.value);
    
    if (userInputNumber > randomNumber) {
        gameResult.textContent = "Too High! Try again.";
        gameResult.style.backgroundColor = "#1e217c";
    }
    else if (userInputNumber < randomNumber) {
        gameResult.textContent = "Too Low! Try again.";
        gameResult.style.backgroundColor = "#1e217c";
    }
    else {
        gameResult.textContent = "Congratulation! You got it right";
        gameResult.style.backgroundColor = "green";
    }
}