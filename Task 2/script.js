// DOM Elements
const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

// State Variables
let currentInput = "0";
let shouldResetScreen = false;

/**
 * Updates the UI display element.
 * Sanitizes visual output if needed (e.g., replacing '*' with '×').
 */
function updateDisplay() {
    display.value = currentInput.replace(/\*/g, "×").replace(/\//g, "÷");
}

/**
 * Appends a numeric digit to the current input string.
 * @param {string} number 
 */
function appendNumber(number) {
    if (currentInput === "0" || shouldResetScreen) {
        currentInput = number;
        shouldResetScreen = false;
    } else {
        currentInput += number;
    }
    updateDisplay();
}

/**
 * Appends or updates mathematical operators safely.
 * @param {string} operator 
 */
function appendOperator(operator) {
    // If a calculation just finished, allow appending an operator to the previous result
    if (shouldResetScreen) {
        shouldResetScreen = false;
    }

    const lastChar = currentInput.slice(-1);

    // Swap the operator if the user changes their mind
    if ("+-*/".includes(lastChar)) {
        currentInput = currentInput.slice(0, -1) + operator;
    } else {
        currentInput += operator;
    }

    updateDisplay();
}

/**
 * Appends a decimal point, ensuring only one exists per number block.
 */
function appendDecimal() {
    if (shouldResetScreen) {
        currentInput = "0";
        shouldResetScreen = false;
    }

    const parts = currentInput.split(/[+\-*/]/);
    const currentPart = parts[parts.length - 1];

    if (!currentPart.includes(".")) {
        currentInput += ".";
        updateDisplay();
    }
}

/**
 * Completely resets the calculator state.
 */
function clearDisplay() {
    currentInput = "0";
    shouldResetScreen = false;
    updateDisplay();
}

/**
 * Deletes the last input character safely.
 */
function deleteLast() {
    if (shouldResetScreen) {
        clearDisplay();
        return;
    }

    currentInput = currentInput.slice(0, -1);

    if (currentInput === "" || currentInput === "-") {
        currentInput = "0";
    }

    updateDisplay();
}

/**
 * Safely evaluates the expression math string.
 * Uses a precision-fixing method to handle JavaScript's float quirks.
 */
function calculate() {
    let expression = currentInput;
    const lastChar = expression.slice(-1);

    // Remove any trailing operator before calculation
    if ("+-*/".includes(lastChar)) {
        expression = expression.slice(0, -1);
    }

    try {
        // Evaluate the mathematical expression safely
        let result = Function(`"use strict"; return (${expression})`)();

        if (result === undefined || isNaN(result) || !isFinite(result)) {
            throw new Error("Invalid operation");
        }

        // Fix JavaScript decimal arithmetic floating issues (e.g. 0.1 + 0.2)
        if (result.toString().includes(".") && result.toString().split(".")[1].length > 10) {
            result = parseFloat(result.toFixed(10));
        }

        currentInput = result.toString();
        shouldResetScreen = true;
        updateDisplay();
    } catch {
        currentInput = "Error";
        updateDisplay();

        // Clear error and reset state after a short delay
        setTimeout(() => {
            clearDisplay();
        }, 1200);
    }
}

// --- Event Listeners ---

// Click Event Listener for Calculator UI Buttons
buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent.trim();

        if (!isNaN(value)) {
            appendNumber(value);
        } else if (value === ".") {
            appendDecimal();
        } else if ("+-*/÷×".includes(value)) {
            // Normalize visual buttons to strict JS operators
            const normalizedOperator = value === "×" ? "*" : value === "÷" ? "/" : value;
            appendOperator(normalizedOperator);
        } else if (value === "=" || value === "Enter") {
            calculate();
        } else if (value === "C" || value === "AC") {
            clearDisplay();
        } else if (value === "←" || value === "Del") {
            deleteLast();
        }
    });
});

// Global Keyboard Accessibility Setup
document.addEventListener("keydown", (e) => {
    // Prevent default browser shortcuts interfering with the app (like backspace navigation)
    if (["/", "*", "-", "+", "Backspace", "Enter", "Escape"].includes(e.key)) {
        e.preventDefault();
    }

    if (!isNaN(e.key) && e.key !== " ") {
        appendNumber(e.key);
    } else if ("+-*/".includes(e.key)) {
        appendOperator(e.key);
    } else if (e.key === ".") {
        appendDecimal();
    } else if (e.key === "Enter" || e.key === "=") {
        calculate();
    } else if (e.key === "Backspace") {
        deleteLast();
    } else if (e.key === "Escape") {
        clearDisplay();
    }
});

// Initialize display UI view on load
updateDisplay();
