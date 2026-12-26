// ==========================================
// DAY 09 - JAVASCRIPT OBJECTS
// ==========================================

// Task 5 - Create a Student Object

const student = {
    studentId: "ST101",
    name: "Student A",
    age: 18,
    gender: "Female",
    qualification: "B.E.",
    department: "CSE (AI & ML)",
    city: "Trichy",
    email: "student@example.com",
    marks: 88
};

console.log("===== TASK 5 =====");

// Display all details
console.log("Student details:", student);

// Dot notation
console.log("Name:", student.name);
console.log("Student ID:", student.studentId);

// Bracket notation
console.log("Department:", student["department"]);
console.log("Marks:", student["marks"]);

// Update city
student.city = "Chennai";

// Add a new property
student.internshipStatus = "Ongoing";

// Delete an existing property
delete student.email;

// Display keys and values
console.log("Updated student:", student);
console.log("Object keys:", Object.keys(student));
console.log("Object values:", Object.values(student));


// Task 10 - Array and Object Conversion

const personalProfile = {
    name: "Student A",
    age: 18,
    city: "Trichy",
    qualification: "B.E. CSE (AI & ML)",

    skills: [
        "Python",
        "HTML",
        "CSS",
        "JavaScript"
    ],

    internship: {
        company: "Inocyx",
        role: "Web Development Intern",
        status: "Ongoing"
    }
};

console.log("\n===== TASK 10 =====");

// Display all properties
console.log("Personal profile:", personalProfile);

// Extract keys
console.log("Keys:", Object.keys(personalProfile));

// Extract values
console.log("Values:", Object.values(personalProfile));

// Extract key-value pairs
console.log("Entries:", Object.entries(personalProfile));

// Access individual skills
console.log("First skill:", personalProfile.skills[0]);
console.log("Second skill:", personalProfile.skills[1]);

// Add a new skill
personalProfile.skills.push("TypeScript");

// Update nested internship details
personalProfile.internship.role = "Frontend Development Intern";
personalProfile.internship.status = "In Progress";

console.log("Updated skills:", personalProfile.skills);
console.log("Updated internship:", personalProfile.internship);

console.log("Complete updated profile:", personalProfile);