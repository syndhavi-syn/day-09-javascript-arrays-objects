// ==========================================
// DAY 09 - SEARCH AND FILTER SYSTEM
// ==========================================

const students = [
    { id: "S01", name: "Anu", department: "CSE", marks: 85 },
    { id: "S02", name: "Priya", department: "IT", marks: 92 },
    { id: "S03", name: "Arun", department: "ECE", marks: 45 },
    { id: "S04", name: "Divya", department: "CSE", marks: 78 },
    { id: "S05", name: "Kavin", department: "IT", marks: 34 },
    { id: "S06", name: "Meena", department: "CSE", marks: 88 },
    { id: "S07", name: "Rahul", department: "ECE", marks: 65 },
    { id: "S08", name: "Nila", department: "IT", marks: 100 },
    { id: "S09", name: "Vijay", department: "CSE", marks: 56 },
    { id: "S10", name: "Kavya", department: "ECE", marks: 72 }
];

console.log("===== TASK 11 =====");

console.log("All students:");
console.table(students);

// Search student by name
const searchName = "Priya";

const studentByName = students.find(
    student =>
        student.name.toLowerCase() === searchName.toLowerCase()
);

console.log("Search by name:", studentByName || "Student not found");

// Search student by ID
const searchId = "S04";

const studentById = students.find(
    student => student.id === searchId
);

console.log("Search by ID:", studentById || "Student not found");

// Filter by department
const selectedDepartment = "CSE";

const byDepartment = students.filter(
    student => student.department === selectedDepartment
);

console.log("Department matches:", byDepartment);
console.log("Department match count:", byDepartment.length);

// Filter by marks
const minimumMarks = 80;

const byMarks = students.filter(
    student => student.marks >= minimumMarks
);

console.log("Marks matches:", byMarks);
console.log("Marks match count:", byMarks.length);

// Find names starting with a particular letter
const startingLetter = "A";

const byLetter = students.filter(
    student =>
        student.name.toLowerCase().startsWith(
            startingLetter.toLowerCase()
        )
);

console.log("Starting letter matches:", byLetter);
console.log("Letter match count:", byLetter.length);

// Find students with marks between 60 and 90
const minimumRange = 60;
const maximumRange = 90;

const byRange = students.filter(
    student =>
        student.marks >= minimumRange &&
        student.marks <= maximumRange
);

console.log("Marks between 60 and 90:", byRange);
console.log("Range match count:", byRange.length);