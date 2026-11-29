// 13. Sum of Odd Numbers
{
    let sum = 0;

    for (let i = 1; i <= 20; i++) {
        if (i % 2 !== 0) {
            sum += i;
        }
    }

    console.log("Sum of Odd Numbers:", sum);
}

// 14. Factorial Using Loop
{
    let num = 5;
    let factorial = 1;

    for (let i = 1; i <= num; i++) {
        factorial *= i;
    }

    console.log("Factorial:", factorial);
}

// 15. Average of Numbers
{
    let numbers = [10, 20, 30, 40, 50];
    let sum = 0;

    for (let i = 0; i < numbers.length; i++) {
        sum += numbers[i];
    }

    let average = sum / numbers.length;

    console.log("Average:", average);
}

// 16. Leap Year Check
{
    let year = 2024;

    if (year % 400 === 0) {
        console.log("Leap Year");
    } else if (year % 100 === 0) {
        console.log("Not a Leap Year");
    } else if (year % 4 === 0) {
        console.log("Leap Year");
    } else {
        console.log("Not a Leap Year");
    }
}
