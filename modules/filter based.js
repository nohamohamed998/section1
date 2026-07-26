const students = require("../data/students");
const calculateAverage = require("./calculateAverage");

function filterPassed() {

    for (let i = 0; i < students.length; i++) {

        let average = calculateAverage(students[i].grades);

        if (average >= 60) {
            console.log(students[i].name + " Passed");
        }
    }
}

module.exports = filterPassed;