// Input marks of a student
let marks = 78;
console.log("Marks: " + marks);

// Using if statement
if (marks >= 90) {
    console.log("Grade: A+");
}

// Using if-else statement
if (marks >= 50) {
    console.log("Result: Pass");
} else {
    console.log("Result: Fail");
}

// Using if-else if-else statement
let grade;
if (marks >= 90) {
    grade = "A+";
} else if (marks >= 80) {
    grade = "A";
} else if (marks >= 70) {
    grade = "B";
} else if (marks >= 60) {
    grade = "C";
} else if (marks >= 50) {
    grade = "D";
} else {
    grade = "Fail";
}
console.log("Calculated Grade: " + grade);

// Using switch statement
switch(grade) {
    case "A+": 
    case "A":
        console.log("Excellent Performance!");
        break;
    case "B":
    case "C":
        console.log("Good Performance");
        break;
    case "D":
        console.log("Needs Improvement");
        break;
    default:
        console.log("Failed! Work Harder");
}