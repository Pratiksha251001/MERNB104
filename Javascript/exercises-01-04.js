// 1. Number Check (Positive, Negative or Zero)
{
    let num = -5;

    if (num > 0) {
        console.log("Positive Number");
    } else if (num < 0) {
        console.log("Negative Number");
    } else {
        console.log("Zero");
    }
}

// 2. Multiplication Table
{
    let num = 5;

    for (let i = 1; i <= 10; i++) {
        console.log(`${num} x ${i} = ${num * i}`);
    }
}

// 3. Number Guessing Game
{
    let secretNumber = 7;
    let guess = 5;

    if (guess === secretNumber) {
        console.log("Correct Guess!");
    } else if (guess < secretNumber) {
        console.log("Too Low!");
    } else {
        console.log("Too High!");
    }
}

// 4. Print Even Numbers
{
    for (let i = 1; i <= 20; i++) {
        if (i % 2 === 0) {
            console.log(i);
        }
    }
}
