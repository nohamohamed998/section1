//project 1



const addToCart = require("./modules/addToCart");
const removeFromCart = require("./modules/removeFromCart");
const listCart = require("./modules/listCart");
const calculateTotal = require("./modules/calculateTotal");

addToCart(1);
addToCart(2);

listCart();

calculateTotal();

removeFromCart(1);

listCart();

calculateTotal();


// project 2
const addStudent = require("./modules/addStudent");
const listStudents = require("./modules/listStudents");
const filterPassed = require("./modules/filterPassed");
const calculateAverage = require("./modules/calculateAverage");

addStudent("Noha", [90, 80, 85]);
addStudent("Ali", [50, 55, 60]);

listStudents();

console.log(calculateAverage([90, 80, 85]));

filterPassed();