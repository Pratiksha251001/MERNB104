const readline = require("node:readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
const inputLines = rl[Symbol.asyncIterator]();

async function ask(question) {
    process.stdout.write(question);
    const { value, done } = await inputLines.next();
    return done ? null : value;
}

async function calculate() {
    try {
        const firstInput = await ask("Enter first number: ");
        const operatorInput = await ask("Enter operator (+, -, *, /): ");
        const secondInput = await ask("Enter second number: ");

        if (firstInput === null || operatorInput === null || secondInput === null) {
            console.log("\nPlease provide all three inputs.");
            return;
        }

        const firstNumber = Number(firstInput);
        const secondNumber = Number(secondInput);
        const operator = operatorInput.trim();

        if (
            firstInput.trim() === "" ||
            secondInput.trim() === "" ||
            !Number.isFinite(firstNumber) ||
            !Number.isFinite(secondNumber)
        ) {
            console.log("Please enter valid numbers.");
            return;
        }

        let result;

        switch (operator) {
            case "+":
                result = firstNumber + secondNumber;
                break;
            case "-":
                result = firstNumber - secondNumber;
                break;
            case "*":
                result = firstNumber * secondNumber;
                break;
            case "/":
                if (secondNumber === 0) {
                    console.log("Cannot divide by zero.");
                    return;
                }
                result = firstNumber / secondNumber;
                break;
            default:
                console.log("Invalid operator. Use +, -, * or /.");
                return;
        }

        console.log(`${firstNumber} ${operator} ${secondNumber} = ${result}`);
    } finally {
        rl.close();
    }
}

calculate();
