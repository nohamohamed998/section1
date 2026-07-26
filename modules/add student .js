const students = require("../data/students");

function addStudent(name, grades) {
    students.push({
        name,
        grades
    });

    console.log("Student Added");
}

module.exports = addStudent;