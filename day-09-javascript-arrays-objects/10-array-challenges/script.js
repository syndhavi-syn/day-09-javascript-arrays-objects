// ==========================================
// DAY 09 - ARRAY ANALYSIS CHALLENGE
// ==========================================

const original = [
    12, 25, 8, 40, 15, 60, 32, 75,
    18, 90, 12, 25, 45, 30, 60, 7
];

console.log("===== TASK 12 =====");

console.log("Original array:", original);

// Remove duplicate values
const unique = original.filter(
    (number, index, array) => array.indexOf(number) === index
);

console.log("Array without duplicates:", unique);

// Arrange unique numbers in ascending order
const ascending = [...unique].sort(
    (a, b) => a - b
);

console.log("Ascending order:", ascending);

// Find second-largest distinct number
const secondLargest = ascending.length >= 2
    ? ascending[ascending.length - 2]
    : "Not enough distinct values";

console.log("Second-largest number:", secondLargest);

// Find second-smallest distinct number
const secondSmallest = ascending.length >= 2
    ? ascending[1]
    : "Not enough distinct values";

console.log("Second-smallest number:", secondSmallest);

// Separate even numbers
const evenNumbers = unique.filter(
    number => number % 2 === 0
);

// Separate odd numbers
const oddNumbers = unique.filter(
    number => number % 2 !== 0
);

console.log("Even numbers:", evenNumbers);
console.log("Odd numbers:", oddNumbers);

// Find numbers divisible by both 3 and 5
const divisibleByBoth = unique.filter(
    number => number % 3 === 0 && number % 5 === 0
);

console.log("Divisible by both 3 and 5:", divisibleByBoth);

// Calculate sum of even numbers
const evenSum = evenNumbers.reduce(
    (total, number) => total + number, 0
);

// Calculate sum of odd numbers
const oddSum = oddNumbers.reduce(
    (total, number) => total + number, 0
);

console.log("Sum of even numbers:", evenSum);
console.log("Sum of odd numbers:", oddSum);

// Reverse the sorted array
const reversed = [...ascending].reverse();

console.log("Reversed array:", reversed);

// Compare original and modified arrays
console.log("Original array:", original);
console.log("Modified array:", unique);
console.log("Original length:", original.length);
console.log("Modified length:", unique.length);

console.log(
    "Duplicate elements removed:",
    original.length - unique.length
);

console.log(
    "Original and modified arrays have identical contents:",
    JSON.stringify(original) === JSON.stringify(unique)
);
