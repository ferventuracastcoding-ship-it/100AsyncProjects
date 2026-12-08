<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Async Dice Roller</title>

<style>
* {
    box-sizing: border-box;
}

body {
    margin: 0;
    padding: 20px;
    background: #101522;
    color: white;
    font-family: Arial, sans-serif;
}

.container {
    max-width: 900px;
    margin: auto;
}

header {
    text-align: center;
    color: #49d9ff;
}

header p {
    color: #aab8cc;
}

.panel {
    background: #1b2638;
    border: 1px solid #344c69;
    padding: 20px;
    margin: 15px 0;
    border-radius: 12px;
}

.controls {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    justify-content: center;
}

button, select {
    padding: 12px 17px;
    border: none;
    border-radius: 7px;
    background: #147fbb;
    color: white;
    font-size: 15px;
    cursor: pointer;
}

button:hover {
    background: #25b9e9;
    color: #101522;
}

button:disabled {
    opacity: .5;
    cursor: not-allowed;
}

.dice-area {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 15px;
    padding: 25px 5px;
}

.die {
    width: 85px;
    height: 85px;
    background: white;
    color: #172235;
    border-radius: 15px;
    display: grid;
    place-items: center;
    font-size: 55px;
    box-shadow: 0 5px 15px #0008;
}

.rolling {
    animation: shake .15s infinite;
}

@keyframes shake {
    0% { transform: rotate(-10deg) scale(.95); }
    50% { transform: rotate(10deg) scale(1.08); }
    100% { transform: rotate(-10deg) scale(.95); }
}

#status {
    text-align: center;
    color: #ffcf68;
    min-height: 25px;
}

.result {
    text-align: center;
    font-size: 35px;
    color: #53e8ae;
}

.stats {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
}

.stat {
    padding: 15px 5px;
    background: #101a29;
    text-align: center;
    border-radius: 8px;
}

.stat strong {
    display: block;
    font-size: 26px;
    color: #49d9ff;
}

.stat small {
    color: #aab8cc;
}

.frequency {
    display: flex;
    align-items: end;
    height: 180px;
    gap: 8px;
    border-bottom: 2px solid #496078;
    padding-top: 15px;
}

.bar-group {
    flex: 1;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: end;
    align-items: center;
    gap: 5px;
    min-width: 0;
}

.bar {
    width: 100%;
    max-width: 65px;
    min-height: 3px;
    background: linear-gradient(#49d9ff, #147fbb);
    border-radius: 5px 5px 0 0;
    transition: height .3s;
}

.bar-group small {
    color: #d0e4f5;
}

.history {
    max-height: 210px;
    overflow-y: auto;
}

.history div {
    padding: 8px;
    border-bottom: 1px solid #344c69;
    font-family: monospace;
}

code {
    color: #6be6ad;
}

@media(max-width: 550px) {
    .stats {
        grid-template-columns: repeat(2, 1fr);
    }

    .die {
        width: 65px;
        height: 65px;
        font-size: 42px;
    }
}
</style>
</head>

<body>

<div class="container">

<header>
    <h1>ASYNC DICE ROLLER</h1>
    <p>Promises • Async/Await • Random Numbers • Dice Tournament</p>
</header>

<div class="panel">

    <h2>Dice Control Center</h2>

    <div class="controls">

        <select id="diceCount">
            <option value="1">1 Dice</option>
            <option value="2" selected>2 Dice</option>
            <option value="3">3 Dice</option>
            <option value="5">5 Dice</option>
        </select>

        <button onclick="rollDice()">🎲 Roll Dice</button>

        <button onclick="roll100()">Roll 100 Times</button>

        <button onclick="resetGame()">Reset</button>

    </div>

    <div class="dice-area" id="diceArea">
        <div class="die">⚀</div>
        <div class="die">⚀</div>
    </div>

    <div id="status">Ready to roll!</div>

    <div class="result">
        Total: <span id="total">0</span>
    </div>

</div>

<div class="panel">

    <h2>Dice Statistics</h2>

    <div class="stats">

        <div class="stat">
            <strong id="rollCount">0</strong>
            <small>Total Rolls</small>
        </div>

        <div class="stat">
            <strong id="highest">0</strong>
            <small>Highest Total</small>
        </div>

        <div class="stat">
            <strong id="lowest">0</strong>
            <small>Lowest Total</small>
        </div>

        <div class="stat">
            <strong id="average">0</strong>
            <small>Average Total</small>
        </div>

    </div>

</div>

<div class="panel">

    <h2>Dice Frequency (Individual Dice)</h2>

    <div class="frequency" id="frequency"></div>

</div>

<div class="panel">

    <h2>Roll History</h2>

    <div class="history" id="history">
        No rolls yet.
    </div>

</div>

</div>

<script>

// ======================================
// 1. DICE DATABASE
// ======================================

// Unicode dice faces.
const faces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

// Frequency of each dice result.
let frequency = [0, 0, 0, 0, 0, 0];

// Store all roll results.
let history = [];

// Store total individual dice.
let individualRolls = 0;

// Prevent overlapping operations.
let busy = false;

// ======================================
// 2. ASYNCHRONOUS PROMISE DICE
// ======================================

function promiseDice() {

    return new Promise((resolve) => {

        // Simulate asynchronous dice rolling.
        setTimeout(() => {

            // Generate a random number from 1 to 6.
            const result = Math.floor(
                Math.random() * 6
            ) + 1;

            resolve(result);

        }, 700);

    });

}

// ======================================
// 3. CREATE DICE DISPLAY
// ======================================

function createDice(count) {

    const area = document.getElementById("diceArea");

    area.innerHTML = "";

    for (let i = 0; i < count; i++) {

        const die = document.createElement("div");

        die.className = "die rolling";

        die.id = "die" + i;

        die.textContent = "🎲";

        area.appendChild(die);

    }

}

// ======================================
// 4. ASYNC DICE ROLLER
// ======================================

async function rollDice() {

    if (busy) return;

    busy = true;

    const count = Number(
        document.getElementById("diceCount").value
    );

    createDice(count);

    document.getElementById("status").textContent =
        "Promise pending... Rolling dice!";

    document.getElementById("total").textContent = "...";

    try {

        let results = [];

        // Roll each die asynchronously.
        for (let i = 0; i < count; i++) {

            const result = await promiseDice();

            results.push(result);

            // Update individual die.
            const die = document.getElementById("die" + i);

            die.classList.remove("rolling");

            die.textContent = faces[result - 1];

        }

        // Calculate total.
        const total = results.reduce(
            (sum, value) => sum + value, 0
        );

        // Update total.
        document.getElementById("total").textContent = total;

        // Record results.
        recordRoll(results, total);

        document.getElementById("status").textContent =
            "Promise resolved successfully!";

    } catch (error) {

        document.getElementById("status").textContent =
            "Error: " + error.message;

    } finally {

        busy = false;

        updateButtons();

        console.log("Dice rolling completed.");

    }

}

// ======================================
// 5. RECORD DICE RESULTS
// ======================================

function recordRoll(results, total) {

    history.push({
        results: [...results],
        total: total,
        date: new Date().toLocaleTimeString()
    });

    // Update frequency for every die.
    results.forEach(number => {

        frequency[number - 1]++;

        individualRolls++;

    });

    updateStatistics();

    updateHistory();

    updateFrequency();

}

// ======================================
// 6. STATISTICS
// ======================================

function updateStatistics() {

    const totals = history.map(item => item.total);

    document.getElementById("rollCount").textContent =
        history.length;

    document.getElementById("highest").textContent =
        Math.max(...totals);

    document.getElementById("lowest").textContent =
        Math.min(...totals);

    const average = totals.reduce(
        (sum, number) => sum + number, 0
    ) / totals.length;

    document.getElementById("average").textContent =
        average.toFixed(2);

}

// ======================================
// 7. FREQUENCY CHART
// ======================================

function updateFrequency() {

    const chart = document.getElementById("frequency");

    chart.innerHTML = "";

    const max = Math.max(...frequency, 1);

    frequency.forEach((count, index) => {

        const group = document.createElement("div");

        group.className = "bar-group";

        const bar = document.createElement("div");

        bar.className = "bar";

        bar.style.height =
            (count / max * 100) + "%";

        const label = document.createElement("small");

        label.textContent = index + 1;

        const value = document.createElement("small");

        value.textContent = count;

        group.appendChild(value);
        group.appendChild(bar);
        group.appendChild(label);

        chart.appendChild(group);

    });

}

// ======================================
// 8. HISTORY
// ======================================

function updateHistory() {

    const element = document.getElementById("history");

    element.innerHTML = "";

    history.slice().reverse().forEach((item, index) => {

        const row = document.createElement("div");

        row.textContent =
            `#${history.length - index} | ` +
            `${item.results.map(n => faces[n - 1]).join(" ")} | ` +
            `Total: ${item.total} | ${item.date}`;

        element.appendChild(row);

    });

}

// ======================================
// 9. ROLL 100 TIMES
// ======================================

async function roll100() {

    if (busy) return;

    busy = true;

    updateButtons();

    const button = document.querySelector(
        'button[onclick="roll100()"]'
    );

    const originalText = button.textContent;

    try {

        for (let i = 0; i < 100; i++) {

            // Each iteration waits for its Promise.
            const result = await promiseDice();

            const die = document.getElementById("die0");

            if (die) {
                die.textContent = faces[result - 1];
            }

            recordRoll([result], result);

            document.getElementById("total").textContent =
                result;

            document.getElementById("status").textContent =
                `Rolling batch: ${i + 1} / 100`;

            button.textContent =
                `Processing ${i + 1}%`;

        }

        document.getElementById("status").textContent =
            "100 asynchronous rolls completed!";

    } finally {

        busy = false;

        button.textContent = originalText;

        updateButtons();

    }

}

// ======================================
// 10. RESET GAME
// ======================================

function resetGame() {

    if (busy) return;

    history = [];

    frequency = [0, 0, 0, 0, 0, 0];

    individualRolls = 0;

    document.getElementById("total").textContent = "0";

    document.getElementById("rollCount").textContent = "0";

    document.getElementById("highest").textContent = "0";

    document.getElementById("lowest").textContent = "0";

    document.getElementById("average").textContent = "0";

    document.getElementById("history").textContent =
        "No rolls yet.";

    document.getElementById("status").textContent =
        "Game reset. Ready to roll!";

    createDice(
        Number(document.getElementById("diceCount").value)
    );

    updateFrequency();

}

// ======================================
// 11. DISABLE BUTTONS
// ======================================

function updateButtons() {

    document.querySelectorAll("button").forEach(button => {

        button.disabled = busy;

    });

}

// ======================================
// 12. INITIALIZE PROJECT
// ======================================

createDice(2);

updateFrequency();

</script>

</body>
</html>
