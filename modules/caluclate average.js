function calculateAverage(grades) {

    let total = 0;

    for (let i = 0; i < grades.length; i++) {
        total += grades[i];
    }

    return total / grades.length;
}

module.exports = calculateAverage;