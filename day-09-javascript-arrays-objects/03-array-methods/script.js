// ==========================================
// DAY 09 - ARRAY METHODS
// ==========================================

// Task 3 - Number Array Operations

const numbers = [12, 25, 8, 40, 15, 60, 32, 75, 18, 90];

console.log("===== TASK 3 =====");

console.log("Original array:", numbers);
console.log("Total elements:", numbers.length);

// Calculate sum
const sum = numbers.reduce(
    (total, number) => total + number, 0
);

// Find largest and smallest numbers
const largest = Math.max(...numbers);
const smallest = Math.min(...numbers);

// Calculate average
const average = sum / numbers.length;

// Separate even and odd numbers
const evenNumbers = numbers.filter(
    number => number % 2 === 0
);

const oddNumbers = numbers.filter(
    number => number % 2 !== 0
);

const greaterThan50 = numbers.filter(
    number => number > 50
);

console.log("Sum:", sum);
console.log("Largest number:", largest);
console.log("Smallest number:", smallest);
console.log("Average:", average);
console.log("Even count:", evenNumbers.length);
console.log("Odd count:", oddNumbers.length);
console.log("Numbers greater than 50:", greaterThan50);


// Task 4 - Array Methods Practice

console.log("\n===== TASK 4 =====");

const practiceNumbers = [
    12, 25, 8, 40, 15, 60, 32, 75, 18, 90
];

// forEach()
console.log("Displaying every number:");

practiceNumbers.forEach(number => {
    console.log(number);
});

// map()
const squares = practiceNumbers.map(
    number => number * number
);

console.log("Squares:", squares);

// filter()
const greaterThan30 = practiceNumbers.filter(
    number => number > 30
);

console.log("Numbers greater than 30:", greaterThan30);

// find()
const firstGreaterThan50 = practiceNumbers.find(
    number => number > 50
);

console.log("First number greater than 50:", firstGreaterThan50);

// findIndex()
const index = practiceNumbers.findIndex(
    number => number > 50
);

console.log("Index of first number greater than 50:", index);

// reduce()
const total = practiceNumbers.reduce(
    (sum, number) => sum + number, 0
);

console.log("Total sum:", total);

// some()
console.log(
    "Any number greater than 80:",
    practiceNumbers.some(number => number > 80)
);

// every()
console.log(
    "All numbers are positive:",
    practiceNumbers.every(number => number > 0)
);

// sort() - Ascending
const ascending = [...practiceNumbers].sort(
    (a, b) => a - b
);

// sort() - Descending
const descending = [...practiceNumbers].sort(
    (a, b) => b - a
);

console.log("Ascending order:", ascending);
console.log("Descending order:", descending);

// Original array remains unchanged
console.log("Original array:", practiceNumbers);