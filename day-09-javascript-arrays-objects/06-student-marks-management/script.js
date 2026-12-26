// ==========================================
// DAY 09 - STUDENT MARKS MANAGEMENT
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

console.log("===== TASK 7 =====");

// Display all students
console.log("All students:");
console.table(students);

// Students scoring 80 or above
const topStudents = students.filter(
    student => student.marks >= 80
);

console.log("Students scoring 80 or above:", topStudents);

// Students scoring below 50
const failedStudents = students.filter(
    student => student.marks < 50
);

console.log("Students below 50:", failedStudents);

// Find student with highest marks
const highestScorer = students.reduce(
    (highest, student) =>
        student.marks > highest.marks ? student : highest
);

console.log("Highest scorer:", highestScorer);

// Calculate class average
const totalMarks = students.reduce(
    (total, student) => total + student.marks, 0
);

const classAverage = totalMarks / students.length;

console.log("Class average:", classAverage);

// Sort by marks in descending order
const sortedStudents = [...students].sort(
    (a, b) => b.marks - a.marks
);

console.log("Students sorted by marks:");
console.table(sortedStudents);

// Create array containing only names and marks
const namesAndMarks = students.map(student => ({
    name: student.name,
    marks: student.marks
}));

console.log("Names and marks:", namesAndMarks);

// Check whether every student scored at least 35
const everyoneScored35 = students.every(
    student => student.marks >= 35
);

console.log("Everyone scored at least 35:", everyoneScored35);

// Check whether any student scored 100
const anyFullMarks = students.some(
    student => student.marks === 100
);

console.log("Any student scored 100:", anyFullMarks);