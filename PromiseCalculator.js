
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Promise Calculator</title>

<style>
* {
    box-sizing: border-box;
}

body {
    margin: 0;
    padding: 25px;
    background: #101820;
    color: white;
    font-family: Arial, sans-serif;
}

.container {
    max-width: 650px;
    margin: 30px auto;
    padding: 25px;
    background: #1c2b36;
    border: 1px solid #20b9c5;
    border-radius: 15px;
    box-shadow: 0 0 25px #000;
}

h1 {
    text-align: center;
    color: #20d5dc;
}

.subtitle {
    text-align: center;
    color: #9cb3c1;
}

input {
    width: 100%;
    padding: 15px;
    margin: 8px 0;
    background: #0c151d;
    color: white;
    border: 1px solid #20b9c5;
    border-radius: 7px;
    font-size: 18px;
}

.buttons {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
    margin-top: 15px;
}

button {
    padding: 15px 5px;
    border: none;
    border-radius: 7px;
    background: #087f91;
    color: white;
    font-size: 17px;
    cursor: pointer;
}

button:hover {
    background: #12bccc;
    color: #101820;
}

.result {
    margin-top: 20px;
    padding: 20px;
    background: #0c151d;
    border-radius: 8px;
    text-align: center;
}

#answer {
    font-size: 30px;
    color: #29e6a0;
    overflow-wrap: anywhere;
}

#status {
    color: #f3c969;
    margin-top: 12px;
}

.history {
    margin-top: 25px;
    padding: 15px;
    background: #0c151d;
    border-radius: 8px;
}

.history li {
    padding: 7px;
    border-bottom: 1px solid #344957;
}

.clear {
    margin-top: 12px;
    width: 100%;
    background: #a83e45;
}

@media(max-width: 450px) {
    .buttons {
        grid-template-columns: repeat(2, 1fr);
    }
}
</style>
</head>

<body>

<div class="container">

    <h1>Promise Calculator</h1>

    <p class="subtitle">
        Async JavaScript • Promises • Await • Error Handling
    </p>

    <input
        type="number"
        id="num1"
        placeholder="Enter first number"
        step="any"
    >

    <input
        type="number"
        id="num2"
        placeholder="Enter second number"
        step="any"
    >

    <div class="buttons">
        <button onclick="calculate('add')">+</button>
        <button onclick="calculate('subtract')">−</button>
        <button onclick="calculate('multiply')">×</button>
        <button onclick="calculate('divide')">÷</button>

        <button onclick="calculate('power')">Power</button>
        <button onclick="calculate('sqrt')">√ First</button>
        <button onclick="calculate('modulo')">Modulo</button>
        <button onclick="calculate('average')">Average</button>
    </div>

    <div class="result">
        <h2>Calculation Result</h2>
        <div id="answer">0</div>
        <p id="status">Ready to calculate</p>
    </div>

    <div class="history">
        <h3>Calculation History</h3>
        <ul id="history"></ul>
        <button class="clear" onclick="clearHistory()">
            Clear History
        </button>
    </div>

</div>

<script>

// Store calculation history.
const calculations = [];

// Select HTML elements.
const answer = document.getElementById("answer");
const status = document.getElementById("status");
const historyList = document.getElementById("history");

// PROMISE-BASED CALCULATION ENGINE.
function promiseCalculator(a, b, operation) {

    return new Promise((resolve, reject) => {

        // Simulate asynchronous processing.
        setTimeout(() => {

            let result;

            // Perform selected operation.
            switch (operation) {

                case "add":
                    result = a + b;
                    break;

                case "subtract":
                    result = a - b;
                    break;

                case "multiply":
                    result = a * b;
                    break;

                case "divide":

                    if (b === 0) {
                        reject("Cannot divide by zero!");
                        return;
                    }

                    result = a / b;
                    break;

                case "power":
                    result = Math.pow(a, b);
                    break;

                case "sqrt":

                    if (a < 0) {
                        reject("Cannot calculate square root of a negative number!");
                        return;
                    }

                    result = Math.sqrt(a);
                    break;

                case "modulo":

                    if (b === 0) {
                        reject("Cannot calculate modulo by zero!");
                        return;
                    }

                    result = a % b;
                    break;

                case "average":
                    result = (a + b) / 2;
                    break;

                default:
                    reject("Unknown operation!");
                    return;
            }

            // Return successful result.
            resolve(result);

        }, 1000);

    });
}

// ASYNC CALCULATE FUNCTION.
async function calculate(operation) {

    // Read input values.
    const a = document.getElementById("num1").value;
    const b = document.getElementById("num2").value;

    // Validate input.
    if (a.trim() === "" || b.trim() === "") {
        answer.textContent = "Error";
        status.textContent = "Enter both numbers.";
        return;
    }

    const num1 = Number(a);
    const num2 = Number(b);

    if (!Number.isFinite(num1) || !Number.isFinite(num2)) {
        answer.textContent = "Error";
        status.textContent = "Enter valid finite numbers.";
        return;
    }

    // Display loading message.
    answer.textContent = "...";
    status.textContent = "Processing Promise...";

    try {

        // Wait for Promise to resolve.
        const result = await promiseCalculator(
            num1,
            num2,
            operation
        );

        // Display result.
        answer.textContent = result;
        status.textContent = "Promise resolved successfully!";

        // Store calculation.
        const record = `${num1} ${operation} ${num2} = ${result}`;

        calculations.push(record);

        // Update history.
        updateHistory();

    } catch (error) {

        // Handle rejected Promise.
        answer.textContent = "Error";
        status.textContent = error;

    } finally {

        // Always execute this block.
        console.log("Calculation process completed.");

    }
}

// UPDATE HISTORY FUNCTION.
function updateHistory() {

    historyList.innerHTML = "";

    calculations.forEach((item, index) => {

        const li = document.createElement("li");

        li.textContent = `${index + 1}. ${item}`;

        historyList.appendChild(li);

    });

}

// CLEAR HISTORY FUNCTION.
function clearHistory() {

    calculations.length = 0;

    updateHistory();

    answer.textContent = "0";

    status.textContent = "History cleared.";

}

// PROMISE .THEN() EXAMPLE.
function testPromise() {

    promiseCalculator(10, 5, "add")

        .then(result => {
            console.log("Then result:", result);
        })

        .catch(error => {
            console.error(error);
        })

        .finally(() => {
            console.log("Promise finished.");
        });

}

// Run test.
testPromise();

</script>

</body>
</html>
