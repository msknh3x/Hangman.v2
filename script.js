// 1. Your Specific Word Bank
const wordBank = {
    easy: ["car", "sun", "hello", "bye", "paper", "ball", "play", "pen", "moon", "copy", "grade", "light", "can", "wifi", "mud"],
    medium: ["summer", "burn", "winter", "spring", "chat", "porche", "clone", "repo", "material", "colors", "earth", "coffee", "github", "keyboard", "mouse"],
    hard: ["artificial intelligence", "machine learning", "cloud computing", "neural networks", "solar system", "university", "computer", "eclipse", "cushion", "hammer", "mirror", "wallet", "curtains"]
};

const levelLives = { easy: 7, medium: 5, hard: 4 };

// 2. Game State
let currentLevel = "easy";
let secretWord = "";
let guessedLetters = [];
let remainingLives = 8;
let streak = 0;
let is2PlayerMode = false; // Starts as False so Computer plays first

// 3. DOM Elements
const wordDisplay = document.getElementById("word-display");
const keyboard = document.getElementById("keyboard");
const livesCount = document.getElementById("lives-count");
const currentLevelDisplay = document.getElementById("current-level");
const categoryDisplay = document.getElementById("category-display");
const streakDisplay = document.getElementById("streak-count");
const message = document.getElementById("message");
const resetBtn = document.getElementById("reset-btn");
const p2Setup = document.getElementById("p2-setup");
const customInput = document.getElementById("custom-word-input");

// 4. Core Game Logic
function initGame() {
    message.textContent = "";
    guessedLetters = [];
    
    // Check if we are playing against computer or a 2nd player
    if (!is2PlayerMode) {
        p2Setup.style.display = "none";
        // Pick random word from your list
        const choices = wordBank[currentLevel];
        secretWord = choices[Math.floor(Math.random() * choices.length)].toLowerCase();
        categoryDisplay.textContent = "Random";
    } else {
        // 2-Player setup
        p2Setup.style.display = "flex";
        categoryDisplay.textContent = "Custom";
        wordDisplay.textContent = "Enter a word above!";
        keyboard.innerHTML = "";
        return; 
    }

    remainingLives = levelLives[currentLevel];
    livesCount.textContent = remainingLives;
    currentLevelDisplay.textContent = currentLevel;
    
    displayWord();
    createKeyboard();
}

function displayWord() {
    // This handles both single words and phrases with spaces
    const displayed = secretWord.split("").map(letter => {
        if (letter === " ") return "&nbsp;";
        return guessedLetters.includes(letter) ? letter : "_";
    }).join(" ");
    
    wordDisplay.innerHTML = displayed;
}

function createKeyboard() {
    keyboard.innerHTML = "";
    const alphabet = "abcdefghijklmnopqrstuvwxyz";
    alphabet.split("").forEach(letter => {
        const btn = document.createElement("button");
        btn.textContent = letter;
        btn.classList.add("letter-btn");
        btn.onclick = () => handleGuess(letter, btn);
        keyboard.appendChild(btn);
    });
}

function handleGuess(letter, button) {
    if (button) button.disabled = true;
    guessedLetters.push(letter);

    if (secretWord.includes(letter)) {
        displayWord();
    } else {
        remainingLives--;
        livesCount.textContent = remainingLives;
    }
    checkGameStatus();
}

function checkGameStatus() {
    // Remove spaces to check if all actual letters are guessed
    const cleanWord = secretWord.replace(/\s/g, "");
    const isWon = cleanWord.split("").every(l => guessedLetters.includes(l));

    if (isWon) {
        streak++;
        streakDisplay.textContent = streak;
        message.textContent = "🎉 VICTORY!";
        message.style.color = "#00ff88"; // Neon Green
        disableKeyboard();
    } else if (remainingLives <= 0) {
        streak = 0;
        streakDisplay.textContent = streak;
        message.textContent = `💀 LOST! Word: ${secretWord.toUpperCase()}`;
        message.style.color = "#ff3366"; // Neon Red
        disableKeyboard();
    }
}

function disableKeyboard() {
    const allButtons = keyboard.querySelectorAll("button");
    allButtons.forEach(btn => btn.disabled = true);
}

// 5. Button Listeners

// SET WORD (2-Player Mode)
document.getElementById("start-p2-btn").onclick = () => {
    const val = customInput.value.trim().toLowerCase();
    if (val.length < 2) {
        alert("Please enter a word longer than 1 letter!");
        return;
    }
    secretWord = val;
    p2Setup.style.display = "none";
    customInput.value = "";
    remainingLives = levelLives[currentLevel];
    livesCount.textContent = remainingLives;
    displayWord();
    createKeyboard();
};

// MODE SWITCHES
document.getElementById("ai-mode-btn").onclick = (e) => {
    is2PlayerMode = false;
    updateModeUI(e.target);
    initGame();
};

document.getElementById("p2-mode-btn").onclick = (e) => {
    is2PlayerMode = true;
    updateModeUI(e.target);
    initGame();
};

function updateModeUI(btn) {
    document.querySelectorAll(".mode-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
}

// DIFFICULTY SWITCHES
document.querySelectorAll(".level-btn").forEach(btn => {
    btn.onclick = (e) => {
        document.querySelectorAll(".level-btn").forEach(b => b.classList.remove("active"));
        e.target.classList.add("active");
        currentLevel = e.target.dataset.level;
        initGame();
    };
});

resetBtn.onclick = initGame;

// START THE GAME AUTOMATICALLY
window.onload = initGame;
