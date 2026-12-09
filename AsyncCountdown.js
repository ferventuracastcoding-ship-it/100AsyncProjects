
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Async Countdown Timer</title>

<style>
* {
    box-sizing: border-box;
}

body {
    margin: 0;
    padding: 30px;
    font-family: Arial, sans-serif;
    background: #07111e;
    color: white;
    text-align: center;
}

.container {
    max-width: 750px;
    margin: 40px auto;
    padding: 35px;
    background: #102438;
    border: 1px solid #17618a;
    border-radius: 15px;
}

h1 {
    color: #38c8ff;
}

#timer {
    font-size: 85px;
    font-weight: bold;
    margin: 30px 0;
    color: #00e5ff;
    font-family: monospace;
}

input {
    width: 120px;
    padding: 12px;
    font-size: 18px;
    text-align: center;
    border-radius: 6px;
    border: none;
}

button {
    padding: 12px 20px;
    margin: 6px;
    border: none;
    border-radius: 6px;
    background: #087eae;
    color: white;
    font-size: 15px;
    cursor: pointer;
}

button:hover {
    background: #00a9e8;
}

.progress {
    height: 15px;
    background: #263e50;
    border-radius: 20px;
    overflow: hidden;
    margin: 25px 0;
}

#progressBar {
    height: 100%;
    width: 100%;
    background: #00d5ff;
    transition: width 0.3s;
}

#status {
    color: #8ce8ff;
    margin: 20px;
}

#log {
    text-align: left;
    background: #071522;
    padding: 15px;
    height: 160px;
    overflow-y: auto;
    border-radius: 8px;
    font-family: monospace;
    color: #7ef5c5;
}

.stats {
    display: flex;
    justify-content: space-around;
    gap: 10px;
    flex-wrap: wrap;
}

.stat {
    padding: 15px;
    background: #19354c;
    border-radius: 8px;
    min-width: 120px;
}
</style>
</head>

<body>

<div class="container">

<h1>ASYNC COUNTDOWN TIMER</h1>
<p>JavaScript Promises • Async/Await • setTimeout</p>

<h3>Set Countdown Duration (Seconds)</h3>

<input type="number" id="duration" value="30" min="1">

<div id="timer">00:30</div>

<div class="progress">
    <div id="progressBar"></div>
</div>

<div>
    <button onclick="startTimer()">START</button>
    <button onclick="pauseTimer()">PAUSE</button>
    <button onclick="resumeTimer()">RESUME</button>
    <button onclick="resetTimer()">RESET</button>
    <button onclick="stepTimer()">STEP</button>
</div>

<h3 id="status">Status: Ready</h3>

<div class="stats">
    <div class="stat">
        <h3 id="elapsed">0</h3>
        <p>Elapsed</p>
    </div>

    <div class="stat">
        <h3 id="remaining">30</h3>
        <p>Remaining</p>
    </div>

    <div class="stat">
        <h3 id="ticks">0</h3>
        <p>Timer Ticks</p>
    </div>
</div>

<h3>Execution Log</h3>
<div id="log"></div>

</div>

<script>

// ======================================
// 1. TIMER VARIABLES
// ======================================

let totalSeconds = 30;
let remainingSeconds = 30;
let elapsedSeconds = 0;
let tickCount = 0;

let running = false;
let paused = false;
let timerPromise = null;

// ======================================
// 2. HTML ELEMENTS
// ======================================

const timerDisplay = document.getElementById("timer");
const durationInput = document.getElementById("duration");
const progressBar = document.getElementById("progressBar");
const statusDisplay = document.getElementById("status");

const elapsedDisplay = document.getElementById("elapsed");
const remainingDisplay = document.getElementById("remaining");
const ticksDisplay = document.getElementById("ticks");

const logDisplay = document.getElementById("log");

// ======================================
// 3. FORMAT TIME
// ======================================

function formatTime(seconds) {

    const minutes = Math.floor(seconds / 60);

    const secondsLeft = seconds % 60;

    return (
        String(minutes).padStart(2, "0") +
        ":" +
        String(secondsLeft).padStart(2, "0")
    );
}

// ======================================
// 4. UPDATE DISPLAY
// ======================================

function updateDisplay() {

    timerDisplay.textContent =
        formatTime(remainingSeconds);

    elapsedDisplay.textContent =
        elapsedSeconds;

    remainingDisplay.textContent =
        remainingSeconds;

    ticksDisplay.textContent =
        tickCount;

    const percentage =
        totalSeconds > 0
        ? (remainingSeconds / totalSeconds) * 100
        : 0;

    progressBar.style.width = percentage + "%";
}

// ======================================
// 5. ASYNCHRONOUS DELAY
// ======================================

function delay(milliseconds) {

    return new Promise(resolve => {

        setTimeout(resolve, milliseconds);

    });

}

// ======================================
// 6. ASYNC COUNTDOWN ENGINE
// ======================================

async function countdown() {

    running = true;
    paused = false;

    statusDisplay.textContent = "Status: Running";

    addLog("Countdown started.");

    while (remainingSeconds > 0) {

        // Wait while timer is paused.
        while (paused && remainingSeconds > 0) {

            await delay(100);

        }

        if (!running) break;

        // Wait one second asynchronously.
        await delay(1000);

        if (!running || paused) continue;

        remainingSeconds--;

        elapsedSeconds++;

        tickCount++;

        updateDisplay();

        addLog(
            "Tick " + tickCount +
            " | Remaining: " + remainingSeconds
        );

    }

    if (remainingSeconds === 0 && running) {

        running = false;

        statusDisplay.textContent = "Countdown Complete!";

        addLog("Countdown finished successfully.");

        alert("Countdown Complete!");

    }

}

// ======================================
// 7. START TIMER
// ======================================

function startTimer() {

    if (running) return;

    totalSeconds =
        Math.max(1, Number(durationInput.value) || 30);

    remainingSeconds = totalSeconds;

    elapsedSeconds = 0;

    tickCount = 0;

    updateDisplay();

    timerPromise = countdown();

}

// ======================================
// 8. PAUSE TIMER
// ======================================

function pauseTimer() {

    if (!running || paused) return;

    paused = true;

    statusDisplay.textContent = "Status: Paused";

    addLog("Timer paused.");

}

// ======================================
// 9. RESUME TIMER
// ======================================

function resumeTimer() {

    if (!running || !paused) return;

    paused = false;

    statusDisplay.textContent = "Status: Resumed";

    addLog("Timer resumed.");

}

// ======================================
// 10. RESET TIMER
// ======================================

function resetTimer() {

    running = false;

    paused = false;

    totalSeconds =
        Math.max(1, Number(durationInput.value) || 30);

    remainingSeconds = totalSeconds;

    elapsedSeconds = 0;

    tickCount = 0;

    updateDisplay();

    statusDisplay.textContent = "Status: Reset";

    addLog("Timer reset.");

}

// ======================================
// 11. STEP TIMER
// ======================================

async function stepTimer() {

    if (running) return;

    if (remainingSeconds <= 0) return;

    if (elapsedSeconds === 0) {
        totalSeconds = Math.max(
            1,
            Number(durationInput.value) || 30
        );
        remainingSeconds = totalSeconds;
    }

    remainingSeconds--;

    elapsedSeconds++;

    tickCount++;

    updateDisplay();

    statusDisplay.textContent = "Status: Manual Step";

    addLog("Manual step executed.");

    if (remainingSeconds === 0) {

        statusDisplay.textContent = "Countdown Complete!";

        addLog("Manual countdown completed.");

    }

}

// ======================================
// 12. EXECUTION LOG
// ======================================

function addLog(message) {

    const entry = document.createElement("p");

    entry.textContent =
        new Date().toLocaleTimeString() +
        " - " +
        message;

    logDisplay.prepend(entry);

}

// ======================================
// 13. INITIALIZE
// ======================================

updateDisplay();

addLog("Async Countdown Engine initialized.");

</script>

</body>
</html>
