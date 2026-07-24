

//Practical Set: Set 1
//Task 1: Student Record System — Welcome Message
console.log("Welcome to the Student Record System!");

//Task 2: Student Record System — Declare and Update Variables
let systemName = "Student Record System"; let totalStudents = 2; console.log(systemName); console.log(totalStudents);

//Task 3: Student Record System — Identify Datatypes
let studentAge = 14;		// Number let studentName = "Arun";	// String let isPassed = true;	// Boolean
console.log(typeof studentAge); console.log(typeof studentName); console.log(typeof isPassed);

//Task 4: Student Record System — Perform a Calculation

let marks1 = 62, marks2 = 42, marks3 = 81;
let average = (marks1 + marks2 + marks3) / 3;
console.log("Average Marks:", average);


//Task 5: Student Record System — Classify a Record

let studentMarks = 62;
if (studentMarks >= 50) { console.log("Result: Pass");
} else {
console.log("Result: Fail");
}


//Task 6: Student Record System — Iterate Over Records
let students = [
{ name: "Abel", marks: 98 },
{ name: "Koushik", marks: 62 },
{ name: "Arul", marks: 25 },
{ name: "Priya", marks: 73 }
];
for (let i = 0; i < students.length; i++) {
console.log(`Name: ${students[i].name}, Marks: ${students[i].marks}`);
}

//Task 7: Student Record System — Skip or Stop Early
for (let i = 0; i < students.length; i++) { if (students[i].marks < 50) {
continue; // skip students below 50 marks
}
console.log(`${students[i].name} qualifies with ${students[i].marks} marks`);
}


//Task 8: Student Record System — Add & Find
students.push({ name: “Abel", marks: =78 }); let topStudent = students[0];
for (let i = 1; i < students.length; i++) {
if (students[i].marks > topStudent.marks) { topStudent = students[i];
}
}
console.log("Highest Scorer:", topStudent.name, topStudent.marks); 

//Task 9: Student Record System — Remove & Sort students.shift(); // removes Arun (first entry)
students.sort((a, b) => a.marks - b.marks); // ascending by marks 
console.log(students);


//Task 10: Student Record System — Create and Print an Object
let student = { name: "Athul",
rollNumber: "2934621", age: 20,
marks: 47,
department: "ADSE"
};
console.log(student.name); console.log(student.rollNumber); console.log(student.age); console.log(student.marks); console.log(student.department);
