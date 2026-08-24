// 1. Word Bank with Categories
const wordBank = {
        easy: ["car", "sun", "hello", "bye", "paper", "ball", "play", "pen", "moon", "copy", "grade", "light", "can", "wifi", "mud"],

    medium: ["summer", "burn", "winter", "spring", "chat", "porche", "clone", "repo", "material", "colors", "earth", "coffee", "github", "keyboard", "mouse" ],
  
    hard: ["artificial intelligence", "machine learning", "cloud computing", "neural networks", "solar system", "university", "computer", "eclipse", "cushion", "hammer", "mirror", "wallet", "curtains" ],
};


const levelLives = { easy: 7, medium: 5, hard: 4 };

// 2. State
let currentLevel = "easy";
let secretWord = "";
let guessedLetters = [];
let remainingLives = 8;
let streak = 0;
let is2PlayerMode = false;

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

// 4. Game Functions
function initGame() {
    message.textContent = "";
    guessedLetters = [];
    
    if (!is2PlayerMode) {
        p2Setup.style.display = "none";
        const choices = wordBank[currentLevel];
        const selected = choices[Math.floor(Math.random() * choices.length)];
        secretWord = selected.word.toLowerCase();
        categoryDisplay.textContent = selected.category;
    } else {
        p2Setup.style.display = "flex";
        categoryDisplay.textContent = "Custom";
        wordDisplay.textContent = "Waiting for word...";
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
    const cleanWord = secretWord.replace(/\s/g, "");
    const isWon = cleanWord.split("").every(l => guessedLetters.includes(l));

    if (isWon) {
        streak++;
        streakDisplay.textContent = streak;
        message.textContent = "🎉 VICTORY!";
        message.style.color = "var(--neon-green)";
        disableKeyboard();
    } else if (remainingLives <= 0) {
        streak = 0;
        streakDisplay.textContent = streak;
        message.textContent = `💀 GAME OVER! Word: ${secretWord.toUpperCase()}`;
        message.style.color = "var(--neon-red)";
        disableKeyboard();
    }
}

function disableKeyboard() {
    const allButtons = keyboard.querySelectorAll("button");
    allButtons.forEach(btn => btn.disabled = true);
}

// 5. Event Listeners
document.getElementById("start-p2-btn").onclick = () => {
    const val = customInput.value.trim().toLowerCase();
    if (val.length < 2) return alert("Word too short!");
    secretWord = val;
    p2Setup.style.display = "none";
    customInput.value = "";
    remainingLives = levelLives[currentLevel];
    livesCount.textContent = remainingLives;
    displayWord();
    createKeyboard();
};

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

document.querySelectorAll(".level-btn").forEach(btn => {
    btn.onclick = (e) => {
        document.querySelectorAll(".level-btn").forEach(b => b.classList.remove("active"));
        e.target.classList.add("active");
        currentLevel = e.target.dataset.level;
        initGame();
    };
});

resetBtn.onclick = initGame;

// Start
initGame();
