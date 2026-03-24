function studentResult() {
    let name = "sai";
    let marks = 85;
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

    return "Name: " + name + 
           "\nMarks: " + marks + 
           "\nGrade: " + grade;
}

console.log(studentResult());