const fs = require("fs");
const path = require("path");
const readline = require("readline");
const dataDirectory = path.join(__dirname, "data");
const filePath = path.join(dataDirectory, "students.json");
if (!fs.existsSync(dataDirectory)) {
    fs.mkdirSync(dataDirectory, { recursive: true });
}
if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, "[]");
}
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
function getStudents() {
    try {
        return JSON.parse(fs.readFileSync(filePath, "utf8"));
    } catch (error) {
        console.log("Could not read student data:", error.message);
        return [];
    }
}
function saveStudents(students) {
    fs.writeFileSync(filePath, JSON.stringify(students, null, 2));
}
function addStudent() {
    rl.question("Enter student name: ", (name) => {
        rl.question("Enter student age: ", (ageInput) => {
            const age = Number(ageInput);
            if (!name.trim() || !Number.isInteger(age) || age <= 0) {
                console.log("Enter a valid name and positive whole-number age.");
                return showMenu();
            }
            const students = getStudents();
            students.push({
                id: Date.now(),
                name: name.trim(),
                age
            });
            saveStudents(students);
            console.log("Student added successfully!");
            showMenu();
        });
    });
}
function viewStudents() {
    const students = getStudents();
    if (students.length === 0) {
        console.log("No students found.");
    } else {
        console.log("\\nStudent List:");
        students.forEach((student) => {
            console.log(
                `ID: ${student.id} | Name: ${student.name} | Age: ${student.age}`
            );
        });
    }
    showMenu();
}
function searchStudent() {
    rl.question("Enter student name to search: ", (name) => {
        const student = getStudents().find(
            (item) => item.name.toLowerCase() === name.trim().toLowerCase()
        );
        console.log(student ? student : "Student not found.");
        showMenu();
    });
}
function deleteStudent() {
    rl.question("Enter student ID to delete: ", (idInput) => {
        const id = Number(idInput);
        const students = getStudents();
        const filtered = students.filter((student) => student.id !== id);
        if (filtered.length === students.length) {
            console.log("Student ID not found.");
        } else {
            saveStudents(filtered);
            console.log("Student deleted successfully!");
        }
        showMenu();
    });
}
function showMenu() {
    console.log(`
===== STUDENT MANAGEMENT SYSTEM =====
1. Add Student
2. View Students
3. Search Student
4. Delete Student
5. Exit
`)
    rl.question("Choose an option: ", (choice) => {
        switch (choice) {
            case "1": return addStudent();
            case "2": return viewStudents();
            case "3": return searchStudent();
            case "4": return deleteStudent();
            case "5":
                console.log("Thank you!");
                return rl.close();
            default:
                console.log("Invalid option.");
                return showMenu();
        }
    });
}
showMenu();