
const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");

let current = "0";
let previous = "";
let operator = "";
let resetDisplay = false;

function updateDisplay() {
    display.textContent = current;
}

function addNumber(value) {
    if (resetDisplay || current === "Error") {
        current = "0";
        resetDisplay = false;
    }

    if (value === "." && current.includes(".")) {
        return;
    }

    if (current === "0" && value !== ".") {
        current = value;
    } else {
        current += value;
    }

    updateDisplay();
}

function chooseOperator(value) {
    if (current === "Error") return;

    if (operator !== "" && !resetDisplay) {
        calculate();
    }

    if (current === "Error") return;

    previous = current;
    operator = value;
    resetDisplay = true;
}

function calculate() {
    if (operator === "" || previous === "" || resetDisplay) {
        return;
    }

    let a = Number(previous);
    let b = Number(current);
    let result;

    switch (operator) {
        case "+":
            result = a + b;
            break;

        case "-":
            result = a - b;
            break;

        case "*":
            result = a * b;
            break;

        case "/":
            result = b === 0 ? "Error" : a / b;
            break;
    }

    current = result === "Error" || !Number.isFinite(result)
        ? "Error"
        : String(Number(result.toFixed(10)));

    previous = "";
    operator = "";
    resetDisplay = true;

    updateDisplay();
}

function clearCalculator() {
    current = "0";
    previous = "";
    operator = "";
    resetDisplay = false;

    updateDisplay();
}

function deleteNumber() {
    if (resetDisplay || current === "Error") return;

    current = current.slice(0, -1);

    if (current === "" || current === "-") {
        current = "0";
    }

    updateDisplay();
}

function percentage() {
    if (current === "Error") return;

    current = String(Number(current) / 100);
    updateDisplay();
}

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.dataset.value;
        const action = button.dataset.action;

        if (action === "clear") {
            clearCalculator();
        } else if (action === "delete") {
            deleteNumber();
        } else if (action === "percent") {
            percentage();
        } else if (action === "calculate") {
            calculate();
        } else if (["+", "-", "*", "/"].includes(value)) {
            chooseOperator(value);
        } else if (value !== undefined) {
            addNumber(value);
        }
    });
});

document.addEventListener("keydown", event => {
    const key = event.key;

    if ("0123456789.".includes(key) && key.length === 1) {
        addNumber(key);
    } else if (["+", "-", "*", "/"].includes(key)) {
        chooseOperator(key);
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    } else if (key === "Escape") {
        clearCalculator();
    } else if (key === "Backspace") {
        deleteNumber();
    } else if (key === "%") {
        percentage();
    }
});
