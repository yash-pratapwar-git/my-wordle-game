const WORDS = ["APPLE", "BEACH", "BRAIN", "BREAD", "BRUSH", "CHAIR", "CHEST", "CHORD", "CLICK", "CLOCK", "CLOUD", "DANCE", "DIARY", "DRINK", "DRIVE", "EARTH", "FEAST", "FIELD", "FRUIT", "GLASS", "GRAIN", "GRAPE", "GREEN", "GHOST", "HEART", "HOUSE", "JUICE", "LIGHT", "LEMON", "MELON", "MONEY", "MUSIC", "NIGHT", "OCEAN", "PARTY", "PIZZA", "PHONE", "PILOT", "PLANE", "PLANT", "PLATE", "POWER", "RADIO", "RIVER", "ROBOT", "SHIRT", "SHOES", "SMILE", "SNAKE", "SPACE", "SPOON", "STORM", "TABLE", "TOAST", "TIGER", "TRAIN", "WATER", "WATCH", "WHALE", "WORLD", "WRITE", "YOUTH"];

// Pick a random word
const secretWord = WORDS[Math.floor(Math.random() * WORDS.length)];
const rows = 6;
const cols = 5;
let currentRow = 0;
let currentCol = 0;
let currentGuess = [];

// Initialize Board
const board = document.getElementById("game-board");
for (let i = 0; i < rows * cols; i++) {
    let tile = document.createElement("div");
    tile.classList.add("tile");
    tile.id = "tile-" + i;
    board.appendChild(tile);
}

// Initialize Keyboard
const keys = [
    "QWERTYUIOP",
    "ASDFGHJKL",
    "ZXCVBNM"
];
const keyboardContainer = document.getElementById("keyboard-container");

keys.forEach((rowString, rowIndex) => {
    let rowDiv = document.getElementById(`row-${rowIndex + 1}`);
    let letters = rowString.split("");
    
    if (rowIndex === 2) { // Add Enter before Z
        addKey("ENTER", rowDiv, true);
    }
    
    letters.forEach(letter => addKey(letter, rowDiv));
    
    if (rowIndex === 2) { // Add Backspace after M
        addKey("⌫", rowDiv, true);
    }
});

function addKey(letter, rowDiv, isWide = false) {
    let key = document.createElement("div");
    key.innerText = letter;
    key.classList.add("key");
    if (isWide) key.classList.add("key-wide");
    key.id = "key-" + letter;
    key.onclick = () => handleInput(letter);
    rowDiv.appendChild(key);
}

// Handle Input (Physical & Virtual)
document.addEventListener("keydown", (e) => {
    let key = e.key.toUpperCase();
    if (key === "ENTER" || key === "BACKSPACE" || /^[A-Z]$/.test(key)) {
        handleInput(key === "BACKSPACE" ? "⌫" : key);
    }
});

function handleInput(key) {
    if (key === "⌫") {
        if (currentCol > 0) {
            currentCol--;
            let tile = document.getElementById(`tile-${currentRow * cols + currentCol}`);
            tile.innerText = "";
            tile.style.borderColor = "#3a3a3c";
            currentGuess.pop();
        }
    } else if (key === "ENTER") {
        if (currentCol === 5) checkGuess();
        else alert("Word too short!");
    } else {
        if (currentCol < 5 && currentRow < 6) {
            let tile = document.getElementById(`tile-${currentRow * cols + currentCol}`);
            tile.innerText = key;
            tile.style.borderColor = "#818384"; // Highlight active border
            currentGuess.push(key);
            currentCol++;
        }
    }
}

function checkGuess() {
    let guessString = currentGuess.join("");
    
    // Check coloring
    for (let i = 0; i < 5; i++) {
        let tile = document.getElementById(`tile-${currentRow * cols + i}`);
        let letter = currentGuess[i];
        let keyElement = document.getElementById("key-" + letter);
        
        // Default to grey
        let color = "absent"; 

        if (letter === secretWord[i]) {
            color = "correct";
        } else if (secretWord.includes(letter)) {
            color = "present";
        }

        // Delay animation slightly for each tile
        setTimeout(() => {
            tile.classList.add(color);
            keyElement.classList.remove("correct", "present", "absent"); // Remove old class
            keyElement.classList.add(color); // Update key color
        }, i * 200);
    }

    if (guessString === secretWord) {
        setTimeout(() => alert("You Win!"), 1500);
        currentRow = 7; // Stop game
    } else {
        if (currentRow === 5) {
            setTimeout(() => alert("Game Over! Word was: " + secretWord), 1500);
        }
        currentRow++;
        currentCol = 0;
        currentGuess = [];
    }
}