const input = document.getElementById("inputpara");
const result = document.getElementById("result");

function getParagraph() {
    const text = input.value;

    if (text.trim() === "") {
        result.textContent = "Please enter a paragraph first.";
        return null;
    }

    return text;
}

function capitalizeText() {
    const text = getParagraph();
    if (text === null) return;

    const firstLetter = text.search(/[a-z]/i);
    result.textContent = firstLetter === -1
        ? text
        : text.slice(0, firstLetter) + text[firstLetter].toUpperCase() + text.slice(firstLetter + 1);
}

function convertToSmallCase() {
    const text = getParagraph();
    if (text === null) return;

    result.textContent = text.toLowerCase();
}

function titleCase() {
    const text = getParagraph();
    if (text === null) return;

    result.textContent = text.toLowerCase().replace(/\b[a-z]/g, letter => letter.toUpperCase());
}

function countSpaces() {
    const text = getParagraph();
    if (text === null) return;

    const spaces = text.match(/ /g) || [];
    result.textContent = `Number of spaces: ${spaces.length}`;
}

function replaceSpacesWithHyphen() {
    const text = getParagraph();
    if (text === null) return;

    result.textContent = text.replace(/ /g, "-");
}

function countLines() {
    const text = getParagraph();
    if (text === null) return;

    const lines = text.split(/\r\n|\n|\r/);
    result.textContent = `Number of lines: ${lines.length}`;
}

function countVowels() {
    const text = getParagraph();
    if (text === null) return;

    const vowels = text.match(/[aeiou]/gi) || [];
    result.textContent = `Number of vowels: ${vowels.length}`;
}

function countConsonants() {
    const text = getParagraph();
    if (text === null) return;

    const consonants = text.match(/[b-df-hj-np-tv-z]/gi) || [];
    result.textContent = `Number of consonants: ${consonants.length}`;
}

function reverseString() {
    const text = getParagraph();
    if (text === null) return;

    result.textContent = Array.from(text).reverse().join("");
}

function checkPalindrome() {
    const text = getParagraph();
    if (text === null) return;

    const normalized = text.toLowerCase().replace(/[^a-z0-9]/g, "");

    if (normalized === "") {
        result.textContent = "Enter letters or numbers to check for a palindrome.";
        return;
    }

    const reversed = Array.from(normalized).reverse().join("");
    result.textContent = normalized === reversed
        ? "The text is a palindrome."
        : "The text is not a palindrome.";
}

function sortString() {
    const text = getParagraph();
    if (text === null) return;

    result.textContent = Array.from(text)
        .sort((first, second) => first.toLowerCase().localeCompare(second.toLowerCase()))
        .join("");
}

function reverseWords() {
    const text = getParagraph();
    if (text === null) return;

    const reversedWords = text.trim().split(/\s+/).reverse().join(" ");
    result.textContent = reversedWords.charAt(0).toUpperCase() + reversedWords.slice(1);
}
