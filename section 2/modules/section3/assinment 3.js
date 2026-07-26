// synchronous



console.log("Start");
console.log("Middle");
console.log("End");

function first() {
    console.log("First Function");
    second();
}

function second() {
    console.log("Second Function");
}

first();

function add(a, b) {
    return a + b;
}

function multiply(result) {
    return result * 2;
}

let sum = add(5, 3);
console.log("Sum =", sum);
console.log("Multiply =", multiply(sum));


//asynchronous


console.log("Hello");

setTimeout(() => {
    console.log("World");
}, 2000);

for (let i = 1; i <= 5; i++) {
    setTimeout(() => {
        console.log(i);
    }, i * 1000);
}

console.log("Loading...");

setTimeout(() => {
    console.log("Done");
}, 3000);

setTimeout(() => {
    console.log("Message received");
}, 4000);


//eventloop

console.log("Start");

setTimeout(() => {
    console.log("Timeout");
}, 0);

console.log("Middle");

setTimeout(() => {
    console.log("Second Timeout");
}, 0);

console.log("End");

//callback
function hello(name, callback) {
    console.log("Hello " + name);
    callback();
}

function finish() {
    console.log("Finished");
}

hello("Noha", finish);

function calculator(a, b, operation) {
    console.log(operation(a, b));
}

calculator(5, 3, function (a, b) {
    return a + b;
});

calculator(5, 3, function (a, b) {
    return a * b;
});

function loadData(callback) {
    console.log("Loading...");

    setTimeout(function () {
        console.log("Data Loaded");
        callback();
    }, 2000);
}

loadData(function () {
    console.log("Finished");
});

function login(username, callback) {
    console.log("Hello " + username);
    callback();
}

login("Noha", function () {
    console.log("Go to Home Page");
});