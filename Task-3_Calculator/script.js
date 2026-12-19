// Select HTML elements
const previousDisplay = document.getElementById("previous");
const currentDisplay = document.getElementById("current");

const buttons = document.querySelectorAll("button");

// Variables
let numPrev = "";
let firstOperand = null;
let operator = "";
let isResultDisplayed = false;


// Listen for button clicks
buttons.forEach(button => {

    button.addEventListener("click", () => {

        const num = button.dataset.number;

        // Number input
        if (num !== undefined) {

            if (isResultDisplayed) {
                numPrev = "";
                isResultDisplayed = false;
            }

            if (num === "." && numPrev.includes(".")) return;

            numPrev += num;
            currentDisplay.textContent = numPrev;
        }


        // Clear calculator
        if (button.dataset.action === "clear") {

            numPrev = "";
            firstOperand = null;
            operator = "";

            currentDisplay.textContent = "0";
            previousDisplay.textContent = "";

            isResultDisplayed = false;
        }


        // Delete last digit
        if (button.dataset.action === "delete") {

            numPrev = numPrev.slice(0, -1);

            currentDisplay.textContent = numPrev || "0";
        }


        // Select operator
        if (button.dataset.operation) {

            if (numPrev === "") return;

            firstOperand = Number(numPrev);
            operator = button.dataset.operation;

            previousDisplay.textContent =
                `${numPrev} ${operator}`;

            numPrev = "";
            currentDisplay.textContent = "0";
            isResultDisplayed = false;
        }


        // Calculate result
        if (button.dataset.action === "result") {

            if (numPrev === "" || firstOperand === null) return;

            const secondOperand = Number(numPrev);

            let result;

            switch (operator) {

                case "+":
                    result = firstOperand + secondOperand;
                    break;

                case "-":
                    result = firstOperand - secondOperand;
                    break;

                case "*":
                    result = firstOperand * secondOperand;
                    break;

                case "/":
                    result = secondOperand === 0
                        ? "Cannot divide by zero"
                        : firstOperand / secondOperand;
                    break;
            }

            currentDisplay.textContent =
                typeof result === "number"
                    ? parseFloat(result.toPrecision(12))
                    : result;

            previousDisplay.textContent =
                `${firstOperand} ${operator} ${secondOperand} =`;

            numPrev = String(result);
            firstOperand = null;
            operator = "";

            isResultDisplayed = true;
        }


        // Positive / negative toggle
        if (button.dataset.action === "sign") {

            if (numPrev === "" || numPrev === "0") return;

            numPrev = String(Number(numPrev) * -1);
            currentDisplay.textContent = numPrev;
        }


        // Percentage
        if (button.dataset.action === "percent") {

            if (numPrev === "") return;

            numPrev = String(Number(numPrev) / 100);
            currentDisplay.textContent = numPrev;
        }

    });

});