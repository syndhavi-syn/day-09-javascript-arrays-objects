// ==========================================
// DAY 09 - ARRAY BASICS
// ==========================================

// Task 1 - Create and Display an Array

const students = [
    "Anu", "Priya", "Kavin", "Divya", "Arun",
    "Meena", "Rahul", "Nila", "Vijay", "Kavya"
];

console.log("===== TASK 1 =====");

console.log("All students:", students);
console.log("First student:", students[0]);
console.log("Last student:", students[students.length - 1]);
console.log("Total students:", students.length);
console.log("Student at index 4:", students[4]);

// Update a student's name
students[2] = "Akash";

console.log("Updated student array:", students);


// Task 2 - Array Modification

const languages = [
    "Python", "Java", "C", "C++", "JavaScript"
];

console.log("\n===== TASK 2 =====");

console.log("Original languages:", [...languages]);

// Add two languages at the end
languages.push("TypeScript", "Ruby");

// Add one language at the beginning
languages.unshift("Go");

// Remove the last language
const removedLast = languages.pop();

// Remove the first language
const removedFirst = languages.shift();

console.log("Removed last language:", removedLast);
console.log("Removed first language:", removedFirst);

console.log(
    "JavaScript exists:",
    languages.includes("JavaScript")
);

console.log("Python index:", languages.indexOf("Python"));

console.log("Final language array:", languages);