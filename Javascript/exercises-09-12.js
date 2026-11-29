// 9. Find the Largest Number
{
    let a = 10;
    let b = 25;
    let c = 15;

    if (a >= b && a >= c) {
        console.log("Largest:", a);
    } else if (b >= a && b >= c) {
        console.log("Largest:", b);
    } else {
        console.log("Largest:", c);
    }
}

// 10. Palindrome Number
{
    let num = 121;
    let original = num;
    let reverse = 0;

    while (num > 0) {
        let digit = num % 10;
        reverse = reverse * 10 + digit;
        num = Math.floor(num / 10);
    }

    if (original === reverse) {
        console.log("Palindrome");
    } else {
        console.log("Not Palindrome");
    }
}

// 11. Count Vowels in a String
{
    let str = "JavaScript Programming";
    let count = 0;

    for (let i = 0; i < str.length; i++) {
        let ch = str[i].toLowerCase();

        if (
            ch === "a" || ch === "e" ||
            ch === "i" || ch === "o" ||
            ch === "u"
        ) {
            count++;
        }
    }

    console.log("Vowels:", count);
}

// 12. Reverse a Number
{
    let num = 12345;
    let reverse = 0;

    while (num > 0) {
        let digit = num % 10;
        reverse = reverse * 10 + digit;
        num = Math.floor(num / 10);
    }

    console.log("Reverse:", reverse);
}
