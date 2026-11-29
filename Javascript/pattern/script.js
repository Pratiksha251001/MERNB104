const sizeInput = document.getElementById("size");
const result = document.getElementById("result");

function getSize() {
    const size = Number(sizeInput.value);

    if (!Number.isInteger(size) || size < 1 || size > 20) {
        result.textContent = "Please enter a whole number from 1 to 20.";
        return null;
    }

    return size;
}

function showPattern(lines) {
    result.textContent = lines.join("\n");
}

function makeCenteredStars(rows) {
    const lines = [];

    for (let row = 1; row <= rows; row++) {
        const spaces = " ".repeat(rows - row);
        const stars = "*".repeat(row * 2 - 1);
        lines.push(spaces + stars);
    }

    return lines;
}

function centerLines(lines) {
    const width = Math.max(...lines.map(line => line.length));

    return lines.map(line => {
        const leftSpaces = Math.floor((width - line.length) / 2);
        return " ".repeat(leftSpaces) + line;
    });
}

function printSquare() {
    const size = getSize();
    if (size === null) return;

    const lines = [];
    for (let row = 0; row < size; row++) {
        lines.push("* ".repeat(size).trimEnd());
    }
    showPattern(lines);
}

function printRightAngle() {
    const size = getSize();
    if (size === null) return;

    const lines = [];
    for (let row = 1; row <= size; row++) {
        lines.push("* ".repeat(row).trimEnd());
    }
    showPattern(lines);
}

function printInvertedTriangle() {
    const size = getSize();
    if (size === null) return;

    const lines = [];
    for (let row = size; row >= 1; row--) {
        lines.push("* ".repeat(row).trimEnd());
    }
    showPattern(lines);
}

function printPyramid() {
    const size = getSize();
    if (size === null) return;

    showPattern(makeCenteredStars(size));
}

function printDiamond() {
    const size = getSize();
    if (size === null) return;

    const lines = makeCenteredStars(size);
    const lowerHalf = makeCenteredStars(size - 1).reverse().map(line => " " + line);
    lines.push(...lowerHalf);
    showPattern(lines);
}

function printNumberPyramid() {
    const size = getSize();
    if (size === null) return;

    const lines = [];
    for (let row = 1; row <= size; row++) {
        const numbers = [];
        for (let number = 1; number <= row; number++) {
            numbers.push(number);
        }
        lines.push(numbers.join(" "));
    }

    showPattern(centerLines(lines));
}

function printPascalsTriangle() {
    const size = getSize();
    if (size === null) return;

    const lines = [];
    let row = [1];

    for (let line = 0; line < size; line++) {
        lines.push(row.join(" "));

        const nextRow = [1];
        for (let position = 1; position < row.length; position++) {
            nextRow.push(row[position - 1] + row[position]);
        }
        nextRow.push(1);
        row = nextRow;
    }

    showPattern(centerLines(lines));
}

function printHollowSquare() {
    const size = getSize();
    if (size === null) return;

    const lines = [];
    for (let row = 0; row < size; row++) {
        let line = "";
        for (let column = 0; column < size; column++) {
            line += row === 0 || row === size - 1 || column === 0 || column === size - 1
                ? "* "
                : "  ";
        }
        lines.push(line.trimEnd());
    }
    showPattern(lines);
}

function printHourglass() {
    const size = getSize();
    if (size === null) return;

    const lines = makeCenteredStars(size).reverse();
    const lowerHalf = makeCenteredStars(size).slice(1);
    lines.push(...lowerHalf);
    showPattern(lines);
}

function printZigZag() {
    const size = getSize();
    if (size === null) return;

    const width = size * 4 - 3;
    const lines = [
        Array(width).fill(" "),
        Array(width).fill(" "),
        Array(width).fill(" ")
    ];
    const rowByStep = [0, 1, 2, 1];

    for (let column = 0; column < width; column++) {
        const row = rowByStep[column % rowByStep.length];
        lines[row][column] = "*";
    }

    showPattern(lines.map(line => line.join("")));
}
