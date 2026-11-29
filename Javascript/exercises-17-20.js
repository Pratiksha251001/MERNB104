// 17. Find Divisors of a Number
{
    let num = 12;

    console.log("Divisors:");

    for (let i = 1; i <= num; i++) {
        if (num % i === 0) {
            console.log(i);
        }
    }
}

// 18. Fibonacci Series
{
    let n = 10;
    let a = 0;
    let b = 1;

    for (let i = 1; i <= n; i++) {
        console.log(a);

        let next = a + b;
        a = b;
        b = next;
    }
}

// 19. Armstrong Number
{
    let num = 153;
    let original = num;
    let sum = 0;
    let digits = String(num).length;

    while (num > 0) {
        let digit = num % 10;
        sum += digit ** digits;
        num = Math.floor(num / 10);
    }

    if (sum === original) {
        console.log("Armstrong Number");
    } else {
        console.log("Not Armstrong Number");
    }
}

// 20. Number Pattern
{
    for (let i = 1; i <= 5; i++) {
        let pattern = "";

        for (let j = 1; j <= i; j++) {
            pattern += j + " ";
        }

        console.log(pattern);
    }
}
