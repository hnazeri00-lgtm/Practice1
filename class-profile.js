
// Class Profile

// Class information
const className = "JavaScript";
const teacherName = "haniye Nazeri";
const studentCount = 20;

// Cities where students come from
const studentCities = ["Mashhad", "Tehran", "Shiraz"];

// Online class status
const isOnline = true;

// Variables to practice JavaScript data types
let classDescription;
const classRoom = null;

// Check the data type of a variable
console.log("Student count type:", typeof studentCount);

// Print class profile using one template literal
console.log(`
--- Class Profile ---
Class Name: ${className}
Teacher Name: ${teacherName}
Number of Students: ${studentCount}
Student Cities: ${studentCities}
Online Class: ${isOnline}
Class Description: ${classDescription}
Class Room: ${classRoom}
`);
