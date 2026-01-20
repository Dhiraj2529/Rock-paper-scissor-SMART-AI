const choice= ["rock","paper","scissor"];
const result = document.getElementById("result");
const display = document.getElementById("display");
const wins = document.getElementById("wins-count");
const losses = document.getElementById("loss-count");
const draws = document.getElementById("draws-count");
const icon = document.getElementById("icon");
const errorBox = document.getElementById("error");
const outputBox = document.getElementById("no-error")

let win = 0;
let loss = 0;
let draw = 0;

// ================= MEMORY =================

// frequency memory
let playerFrequency = {
    rock: 0,
    paper: 0,
    scissor: 0
};

// transition memory (pattern)
let transitionMemory = {
    rock: { rock: 0, paper: 0, scissor: 0 },
    paper: { rock: 0, paper: 0, scissor: 0 },
    scissor: { rock: 0, paper: 0, scissor: 0 }
};

let previousMove = null;

// ================= HELPER FUNCTIONS =================

function randomChoice() {
    return choice[Math.floor(Math.random() * 3)];
}

function counterMove(move) {
    if (move === "rock") return "paper";
    if (move === "paper") return "scissor";
    if (move === "scissor") return "rock";
}

// check confidence (avoid fake patterns)
function isConfident(counts) {
    const total = Object.values(counts).reduce((a, b) => a + b, 0);
    if (total < 3) return false;

    const max = Math.max(...Object.values(counts));
    return max / total >= 0.6;
}

// predict based on transition (alternating patterns)
function predictFromTransition() {
    if (!previousMove) return null;

    const counts = transitionMemory[previousMove];
    if (!isConfident(counts)) return null;

    return Object.keys(counts).reduce((a, b) =>
        counts[a] > counts[b] ? a : b
    );
}

// predict based on frequency (habit)
function predictFromFrequency() {
    const total = Object.values(playerFrequency).reduce((a, b) => a + b, 0);
    if (total < 5) return null;

    return Object.keys(playerFrequency).reduce((a, b) => //returns the most frequenty used move
        playerFrequency[a] > playerFrequency[b] ? a : b
    );
}

// main AI brain
function getComputerChoice() {
    let predicted = predictFromTransition();
    if (!predicted) predicted = predictFromFrequency();

    // hybrid intelligence: If the computer always plays the perfect counter move, the player will learn the AI and beat it.
    // So we want: Mostly smart behavior Sometimes unpredictable behavior . This line creates that balance.
    if (predicted && Math.random() < 0.7) {
        return counterMove(predicted);
    }
    return randomChoice();
}

// ================= MAIN GAME FUNCTION =================
function check(){

    errorBox.classList.remove("hidden");
    outputBox.classList.remove("hidden");

let playerchoice = document.getElementById("playerchoice").value.toLowerCase().trim();
// let computer = choice[Math.floor(Math.random() * 3)];

if(!choice.includes(playerchoice)){ 
    errorBox.textContent = "❌ Invalid input! Type rock, paper or scissor";
    errorBox.classList.remove("hidden");
    outputBox.classList.add("hidden");
    playerchoice.value = "";
    return;
}

let computer = getComputerChoice();

playerFrequency[playerchoice]++;
if(previousMove) {
    transitionMemory[previousMove][playerchoice]++;
}
previousMove = playerchoice;

icon.innerHTML = `<img src="${playerchoice.choice}.png" width ="80">`

display.innerHTML = `PLAYER : ${playerchoice} <br>
                     COMPUTER : ${computer}`;

 if(playerchoice === computer){
    result.textContent = `IT's A TIE`;
    draw++;
 }
else if ((playerchoice === "rock" && computer === "scissor") ||
        (playerchoice === "paper" && computer === "rock") ||
        (playerchoice === "scissor" && computer === "paper")) {
        result.textContent = "YOU WIN";
        win++;
    }
else {
    result.textContent = "YOU LOSE";
    loss++;
    }

 wins.textContent = win;
 losses.textContent = loss;
 draws.textContent = draw;

 playerchoice.value="";
}
