// ==========================================
// DAY 09 - EMPLOYEE MANAGEMENT
// ==========================================

const employees = [
    {
        id: "E101",
        name: "Arun",
        department: "Frontend",
        designation: "Developer",
        salary: 35000,
        experience: 3,
        city: "Chennai"
    },
    {
        id: "E102",
        name: "Priya",
        department: "Backend",
        designation: "Engineer",
        salary: 45000,
        experience: 4,
        city: "Bengaluru"
    },
    {
        id: "E103",
        name: "Kavin",
        department: "Frontend",
        designation: "Junior Developer",
        salary: 28000,
        experience: 1,
        city: "Trichy"
    },
    {
        id: "E104",
        name: "Divya",
        department: "Design",
        designation: "UI Designer",
        salary: 32000,
        experience: 2,
        city: "Madurai"
    },
    {
        id: "E105",
        name: "Meena",
        department: "Frontend",
        designation: "Senior Developer",
        salary: 52000,
        experience: 5,
        city: "Chennai"
    }
];

console.log("===== TASK 6 =====");

// Display all employees
console.log("All employees:");
console.table(employees);

// Find Frontend employees
const frontendEmployees = employees.filter(
    employee => employee.department === "Frontend"
);

console.log("Frontend employees:", frontendEmployees);

// Find employees earning more than 30000
const highSalaryEmployees = employees.filter(
    employee => employee.salary > 30000
);

console.log("Salary above 30000:", highSalaryEmployees);

// Find highest-paid employee
const highestPaid = employees.reduce(
    (highest, employee) =>
        employee.salary > highest.salary ? employee : highest
);

console.log("Highest-paid employee:", highestPaid);

// Calculate total salary
const totalSalary = employees.reduce(
    (total, employee) => total + employee.salary, 0
);

console.log("Total salary:", totalSalary);

// Find employees with more than 2 years of experience
const experiencedEmployees = employees.filter(
    employee => employee.experience > 2
);

console.log("Experience above 2 years:", experiencedEmployees);

// Extract employee names
const employeeNames = employees.map(
    employee => employee.name
);

console.log("Employee names:", employeeNames);

// Search employee by ID
const searchId = "E103";

const foundEmployee = employees.find(
    employee => employee.id === searchId
);

console.log(
    "Employee search result:",
    foundEmployee || "Employee not found"
);